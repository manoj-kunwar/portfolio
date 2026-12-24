// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { resolveProvider, sendContactEmail, EmailError } from "../../server/email.js";
import { getProviderConfig } from "../../server/llm.js";
import { buildFacts, buildSystemPrompt } from "../../server/agentPrompt.js";
import { singleLine, escapeHtml, createRateLimiter } from "../../server/http.js";
import agentHandler from "../../api/agent.js";
import contactHandler from "../../api/contact.js";

const validForm = {
  name: "Asha Reviewer",
  email: "asha@example.com",
  subject: "Full-stack role",
  message: "We would love to talk about a full-stack role on our team.",
};

function mockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(key, value) {
      this.headers[key.toLowerCase()] = value;
    },
    end(chunk) {
      this.body = chunk ? JSON.parse(chunk) : null;
    },
  };
  return res;
}

function jsonResponse(data, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    text: async () => (typeof data === "string" ? data : JSON.stringify(data)),
  };
}

describe("Contact email providers", () => {
  it("selects providers in priority order and honours CONTACT_PROVIDER", () => {
    expect(resolveProvider({})).toBe("formsubmit");
    expect(resolveProvider({ RESEND_API_KEY: "re_test" })).toBe("resend");
    expect(resolveProvider({ WEB3FORMS_ACCESS_KEY: "key" })).toBe("web3forms");
    expect(resolveProvider({ FORMSPREE_FORM_ID: "abc" })).toBe("formspree");
    expect(
      resolveProvider({ RESEND_API_KEY: "re_test", CONTACT_PROVIDER: "formspree", FORMSPREE_FORM_ID: "abc" })
    ).toBe("formspree");
    expect(() => resolveProvider({ CONTACT_PROVIDER: "web3forms" })).toThrow(EmailError);
  });

  it("sends via Resend with reply_to and escapes HTML in the email", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ id: "email_123" }));
    const result = await sendContactEmail(
      { ...validForm, name: "<b>Asha</b>", message: "Hello <script>alert(1)</script>" },
      { env: { RESEND_API_KEY: "re_test" }, fetchImpl }
    );

    expect(result).toEqual({ provider: "resend", id: "email_123" });
    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(options.headers.Authorization).toBe("Bearer re_test");
    const payload = JSON.parse(options.body);
    expect(payload.to).toEqual(["manojkunwar626@gmail.com"]);
    expect(payload.reply_to).toBe("asha@example.com");
    expect(payload.html).not.toContain("<script>");
    expect(payload.html).toContain("&lt;script&gt;");
    expect(payload.subject).not.toMatch(/[\r\n]/);
  });

  it("reports FormSubmit activation as EMAIL_ACTIVATION_PENDING instead of pretending to send", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: "false",
        message:
          "This form needs Activation. We've sent you an email containing an 'Activate Form' link.",
      })
    );

    await expect(sendContactEmail(validForm, { env: {}, fetchImpl })).rejects.toMatchObject({
      status: 503,
      code: "EMAIL_ACTIVATION_PENDING",
    });
    expect(fetchImpl.mock.calls[0][0]).toBe(
      "https://formsubmit.co/ajax/manojkunwar626%40gmail.com"
    );
  });

  it("treats FormSubmit success as delivered and rejects other failures", async () => {
    const okFetch = vi.fn().mockResolvedValue(jsonResponse({ success: "true", message: "ok" }));
    await expect(sendContactEmail(validForm, { env: {}, fetchImpl: okFetch })).resolves.toEqual({
      provider: "formsubmit",
    });

    const badFetch = vi.fn().mockResolvedValue(jsonResponse({ success: "false", message: "nope" }));
    await expect(sendContactEmail(validForm, { env: {}, fetchImpl: badFetch })).rejects.toMatchObject({
      code: "EMAIL_SEND_FAILED",
    });
  });

  it("rejects oversized messages before contacting any provider", async () => {
    const fetchImpl = vi.fn();
    await expect(
      sendContactEmail({ ...validForm, message: "x".repeat(6000) }, { env: {}, fetchImpl })
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("Agent LLM configuration and prompt", () => {
  it("returns null when no LLM key is configured and picks configured providers otherwise", () => {
    expect(getProviderConfig({})).toBeNull();
    expect(getProviderConfig({ GROQ_API_KEY: "gsk_test" })).toMatchObject({
      name: "groq",
      model: "llama-3.3-70b-versatile",
    });
    expect(getProviderConfig({ OPENAI_API_KEY: "sk_test", AGENT_MODEL: "gpt-4.1-mini" })).toMatchObject({
      name: "openai",
      model: "gpt-4.1-mini",
    });
    expect(getProviderConfig({ GEMINI_API_KEY: "x" })).toMatchObject({ name: "gemini" });
    expect(getProviderConfig({ OPENROUTER_API_KEY: "x" })).toMatchObject({ name: "openrouter" });
  });

  it("derives the fact sheet from portfolio data and includes strict grounding rules", () => {
    const facts = buildFacts();
    expect(facts).toContain("CareOS");
    expect(facts).toContain("1666");
    expect(facts).toContain("CGPA 7.64");
    expect(facts).toContain("No internship, employment or work history");

    const prompt = buildSystemPrompt();
    expect(prompt).toContain("STRICT GROUNDING RULES");
    expect(prompt).toContain("Use ONLY the VERIFIED FACTS below");
    expect(prompt).toContain("never pretend to be him");
    expect(prompt).toContain("manojkunwar626@gmail.com");
  });
});

describe("Server helpers and API handlers", () => {
  it("strips header-breaking characters, escapes HTML and rate limits per key", () => {
    expect(singleLine("Hello\r\nBcc: evil@example.com")).toBe("Hello Bcc: evil@example.com");
    expect(escapeHtml(`<a href="x">'&`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;");

    const limiter = createRateLimiter({ windowMs: 1000, max: 2 });
    expect(limiter.check("ip").allowed).toBe(true);
    expect(limiter.check("ip").allowed).toBe(true);
    const blocked = limiter.check("ip");
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
    expect(limiter.check("other").allowed).toBe(true);
  });

  it("answers agent questions locally with no key configured", async () => {
    const res = mockRes();
    await agentHandler(
      {
        method: "POST",
        headers: {},
        socket: { remoteAddress: "203.0.113.10" },
        body: { messages: [{ role: "user", content: "What is his LeetCode rating?" }] },
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(res.body.provider).toBe("knowledge");
    expect(res.body.reply).toContain("1666");
    expect(res.body.reply).toContain("30+ rated contests");
  });

  it("validates agent requests and rejects bad methods", async () => {
    const getRes = mockRes();
    await agentHandler({ method: "GET", headers: {} }, getRes);
    expect(getRes.statusCode).toBe(405);
    expect(getRes.headers.allow).toBe("POST");

    const badRes = mockRes();
    await agentHandler(
      { method: "POST", headers: {}, socket: {}, body: { messages: [] } },
      badRes
    );
    expect(badRes.statusCode).toBe(400);

    const noUserRes = mockRes();
    await agentHandler(
      {
        method: "POST",
        headers: {},
        socket: {},
        body: { messages: [{ role: "assistant", content: "hello" }] },
      },
      noUserRes
    );
    expect(noUserRes.statusCode).toBe(400);
  });

  it("validates contact payloads, caps message length and accepts honeypot silently", async () => {
    const res = mockRes();
    await contactHandler(
      {
        method: "POST",
        headers: {},
        socket: { remoteAddress: "203.0.113.11" },
        body: { name: "A", email: "nope", subject: "", message: "hi" },
      },
      res
    );
    expect(res.statusCode).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect(Object.keys(res.body.errors).sort()).toEqual(["email", "message", "name", "subject"]);

    const longRes = mockRes();
    await contactHandler(
      {
        method: "POST",
        headers: {},
        socket: { remoteAddress: "203.0.113.12" },
        body: { ...validForm, message: "x".repeat(6000) },
      },
      longRes
    );
    expect(longRes.statusCode).toBe(400);
    expect(longRes.body.code).toBe("VALIDATION_ERROR");

    const botRes = mockRes();
    await contactHandler(
      {
        method: "POST",
        headers: {},
        socket: { remoteAddress: "203.0.113.13" },
        body: { ...validForm, website: "http://spam.example" },
      },
      botRes
    );
    expect(botRes.statusCode).toBe(200);
    expect(botRes.body).toEqual({ ok: true, provider: "ignored" });
  });
});
