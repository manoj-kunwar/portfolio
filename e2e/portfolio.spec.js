import { test, expect } from "@playwright/test";

const isMobile = (testInfo) => testInfo.project.name.includes("mobile");

async function scrollThroughPage(page) {
  await page.evaluate(async () => {
    // Instant scrolling so CSS `scroll-behavior: smooth` doesn't skip sections.
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const step = window.innerHeight * 0.65;
    for (let y = 0; y <= root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 140));
    }
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  });
  // Let reveal transitions finish and lazy images decode.
  await page.waitForTimeout(1100);
}

async function clickCentered(locator) {
  await locator.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await locator.click();
}

test.describe("Portfolio", () => {
  test("loads cleanly with no console errors, broken images or horizontal overflow", async ({
    page,
  }, testInfo) => {
    const errors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Full-stack engineer");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("actually work.");

    // The bottom dock is mobile-only; the full nav is desktop-only.
    if (isMobile(testInfo)) {
      await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
    } else {
      await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
    }

    await scrollThroughPage(page);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);

    const brokenImages = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src)
    );
    expect(brokenImages).toEqual([]);

    const loadedImages = await page.evaluate(() =>
      Array.from(document.images).filter((img) => img.naturalWidth > 0).length
    );
    // 2 portraits + 2 project covers (+ 2 hero mini-covers) are all loaded on the page.
    expect(loadedImages).toBeGreaterThanOrEqual(6);

    expect(errors).toEqual([]);

    await page.screenshot({
      path: `test-results/full-page-${testInfo.project.name}.png`,
      fullPage: true,
    });
  });

  test("navigation reaches every section and sets the active state", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    const mobile = isMobile(testInfo);

    if (mobile) {
      const dock = page.getByRole("navigation", { name: "Mobile navigation" });
      const targets = [
        ["Work", "work"],
        ["AI", "assistant"],
        ["About", "about"],
        ["Contact", "contact"],
        ["Home", "home"],
      ];

      for (const [label, id] of targets) {
        await dock.getByRole("link", { name: label, exact: true }).click();
        await expect(page.locator(`#${id}`)).toBeInViewport();
        await expect(
          dock.getByRole("link", { name: label, exact: true })
        ).toHaveAttribute("aria-current", "page", { timeout: 4000 });
      }

      // Sections that live between the tabs are reachable by scrolling.
      await page.locator("#journey").scrollIntoViewIfNeeded();
      await expect(page.locator("#journey")).toBeInViewport();
      await page.locator("#stack").scrollIntoViewIfNeeded();
      await expect(page.locator("#stack")).toBeInViewport();

      // Touch targets meet the 44px guideline.
      const boxes = await dock.locator("a").evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().height)
      );
      boxes.forEach((height) => expect(height).toBeGreaterThanOrEqual(44));
    } else {
      const nav = page.getByRole("navigation", { name: "Primary" });
      const targets = [
        ["Work", "work"],
        ["About", "about"],
        ["Journey", "journey"],
        ["Stack", "stack"],
        ["AI", "assistant"],
        ["Contact", "contact"],
      ];

      for (const [label, id] of targets) {
        await nav.getByRole("link", { name: label, exact: true }).click();
        await expect(page.locator(`#${id}`)).toBeInViewport();
        await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute(
          "aria-current",
          "true",
          { timeout: 4000 }
        );
      }
    }
  });

  test("case study sheet opens, traps focus and closes on Escape or the close button", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /read the careos case study/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "CareOS", level: 2 })).toBeVisible();
    await expect(dialog.getByText("Engineering highlights")).toBeVisible();
    await expect(dialog.getByText("The problem")).toBeVisible();
    await expect(dialog.getByRole("link", { name: /visit live site/i })).toHaveAttribute(
      "href",
      "https://doctor-and-patient.vercel.app/"
    );
    await expect(dialog.getByRole("link", { name: /view source/i })).toHaveAttribute(
      "href",
      "https://github.com/manoj-kunwar/CareOS"
    );
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");

    // Focus moves into the dialog, and Tab stays trapped inside it.
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.getAttribute("aria-label")))
      .toBe("Close case study");
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const panel = document.querySelector('[role="dialog"]');
        return panel ? panel.contains(document.activeElement) : false;
      });
      expect(inside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");

    // The second live product opens the same sheet.
    await page.getByRole("button", { name: /read the wanderlust case study/i }).click();
    const secondDialog = page.getByRole("dialog");
    await expect(secondDialog).toBeVisible();
    await expect(secondDialog.getByText("Overlap-proof bookings")).toBeVisible();
    await expect(secondDialog.getByRole("heading", { name: "Wanderlust", level: 2 })).toBeVisible();
    await expect(secondDialog.getByRole("link", { name: /visit live site/i })).toHaveAttribute(
      "href",
      "https://wanderlust-pdro.onrender.com/"
    );
    await secondDialog.getByRole("button", { name: "Close case study" }).click();
    await expect(secondDialog).toHaveCount(0);
  });

  test("toolkit tabs switch by click and keyboard", async ({ page }) => {
    await page.goto("/");

    const stack = page.locator("#stack");
    await stack.scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: /^Data/i }).click();
    await expect(page.getByRole("tabpanel")).toContainText("MongoDB");
    await expect(page.getByRole("tabpanel")).toContainText("Redis");
    await page.getByRole("tab", { name: /^Data/i }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: /Cloud & DevOps/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await expect(page.getByRole("tabpanel")).toContainText("AWS");
    await page.keyboard.press("End");
    await expect(page.getByRole("tab", { name: /Core CS/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await expect(page.getByRole("tabpanel")).toContainText("Data Structures & Algorithms");
  });

  test("AI agent answers grounded questions in the chat", async ({ page }) => {
    await page.goto("/");
    const assistant = page.locator("#assistant");
    await assistant.scrollIntoViewIfNeeded();

    const input = assistant.getByLabel(/ask manoj's ai agent a question/i);
    await input.fill("What is his LeetCode rating?");
    await input.press("Enter");

    await expect(assistant.getByText(/Peak LeetCode rating: 1666/i)).toBeVisible();
    await expect(assistant.getByText(/30\+ rated contests/i)).toBeVisible();
    await expect(assistant.getByText(/grounded in verified portfolio facts/i).first()).toBeVisible();

    // Suggested prompt chip asks about a project and returns grounded detail.
    await assistant.getByRole("button", { name: /reset/i }).click();
    await assistant.getByRole("button", { name: "Tell me about CareOS" }).click();
    await expect(assistant.getByText(/Telemedicine & appointment platform/i)).toBeVisible();
    await expect(assistant.getByText(/ZegoCloud/i).first()).toBeVisible();
    await expect(assistant.getByText(/prescription|pharmacy|health monitoring/i)).toHaveCount(0);

    // Reset clears the conversation back to the greeting.
    await assistant.getByRole("button", { name: /reset/i }).click();
    await expect(assistant.getByText(/What is his LeetCode rating\?/)).toHaveCount(1); // suggestion chip
    await expect(assistant.getByText(/Peak LeetCode rating: 1666/i)).toHaveCount(0);
  });

  test("AI agent offers a topic launchpad, sources and follow-up questions", async ({ page }) => {
    await page.goto("/");
    const assistant = page.locator("#assistant");
    await assistant.scrollIntoViewIfNeeded();

    // Topic launchpad sends a grounded question about AI/LLM work.
    await assistant.getByRole("button", { name: "AI & LLM" }).click();
    await expect(assistant.getByText(/AI Engineering — LLM features grounded in retrieval/i)).toBeVisible();
    await expect(assistant.getByText(/Google Gemini/).first()).toBeVisible();
    await expect(assistant.getByText(/CineMatch AI/)).toHaveCount(0);

    // Source chips point at verified pages.
    const liveSource = assistant.getByRole("link", { name: /Wanderlust live/i });
    await expect(liveSource).toHaveAttribute("href", "https://wanderlust-pdro.onrender.com/");
    await expect(assistant.getByRole("link", { name: /Technical toolkit/i })).toHaveAttribute("href", "#stack");

    // Follow-up chips continue the conversation.
    await assistant.getByRole("button", { name: "Tell me about Wanderlust" }).click();
    await expect(assistant.getByText(/Booking & trip-planning marketplace/i).last()).toBeVisible();
    await expect(assistant.getByText(/wanderlust-pdro\.onrender\.com/).first()).toBeVisible();
    await expect(assistant.getByText(/StayNest/)).toHaveCount(0);

    // Reset returns to the starters; project answers carry live-app sources and follow-ups.
    await assistant.getByRole("button", { name: /reset/i }).click();
    await expect(assistant.getByRole("button", { name: "What has Manoj shipped?" })).toBeVisible();
    await assistant.getByRole("button", { name: "Tell me about CareOS" }).click();
    await expect(assistant.getByRole("link", { name: /Live app/i })).toHaveAttribute(
      "href",
      "https://doctor-and-patient.vercel.app/"
    );
    await assistant.getByRole("button", { name: "How was CareOS built?" }).click();
    await expect(assistant.getByText(/How CareOS is built/i)).toBeVisible();
    await expect(assistant.getByText(/aggregation/i).first()).toBeVisible();
  });

  test("contact form validates, sends through /api/contact, shows success and resets", async ({
    page,
  }) => {
    const payloads = [];
    await page.route("**/api/contact", async (route) => {
      payloads.push(route.request().postDataJSON());
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, provider: "formsubmit" }),
      });
    });

    await page.goto("/");
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();

    // Invalid submission is blocked client-side and never hits the API.
    await clickCentered(contact.getByRole("button", { name: /send email/i }));
    await expect(contact.getByText(/please enter your name/i)).toBeVisible();
    await expect(contact.getByText(/please enter a valid email address/i)).toBeVisible();
    await expect(contact.getByText(/please add a short subject/i)).toBeVisible();
    await expect(contact.getByText(/tell me a little more/i)).toBeVisible();
    expect(payloads).toHaveLength(0);

    // Filling the form updates the WhatsApp click-to-chat draft.
    await contact.getByLabel("Name").fill("Playwright Reviewer");
    await contact.getByLabel("Email").fill("qa@example.com");
    await contact.getByLabel("Subject").fill("Full-stack role inquiry");
    await contact.getByLabel("Message").fill(
      "Hello Manoj, this is an end-to-end test message about a full-stack role."
    );

    const whatsappHref = await contact
      .getByRole("link", { name: /send on whatsapp/i })
      .getAttribute("href");
    expect(whatsappHref).toMatch(/^https:\/\/wa\.me\/916355499709\?text=/);
    expect(decodeURIComponent(whatsappHref)).toContain("Playwright Reviewer");
    expect(decodeURIComponent(whatsappHref)).toContain("Full-stack role inquiry");

    await contact.getByRole("button", { name: /send email/i }).click();

    await expect(contact.getByRole("heading", { name: "Message sent." })).toBeVisible();
    await expect(contact.getByText(/on its way to Manoj/i)).toBeVisible();
    expect(payloads).toHaveLength(1);
    expect(payloads[0]).toMatchObject({
      name: "Playwright Reviewer",
      email: "qa@example.com",
      subject: "Full-stack role inquiry",
      message: "Hello Manoj, this is an end-to-end test message about a full-stack role.",
    });

    const alsoWhatsApp = contact.getByRole("link", { name: /also send on whatsapp/i });
    await expect(alsoWhatsApp).toHaveAttribute("href", whatsappHref);

    await contact.getByRole("button", { name: /send another message/i }).click();
    await expect(contact.getByRole("button", { name: /send email/i })).toBeVisible();
    await expect(contact.getByLabel("Name")).toHaveValue("");
  });

  test("contact form never fakes success when email delivery fails", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Direct email delivery isn't set up yet, so your message wasn't sent. Please send it on WhatsApp or open it in your email app instead.",
        }),
      });
    });

    await page.goto("/");
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();

    await contact.getByLabel("Name").fill("Playwright Reviewer");
    await contact.getByLabel("Email").fill("qa@example.com");
    await contact.getByLabel("Subject").fill("Full-stack role inquiry");
    await contact.getByLabel("Message").fill(
      "Hello Manoj, this is an end-to-end test message about a full-stack role."
    );
    await contact.getByRole("button", { name: /send email/i }).click();

    await expect(contact.getByText(/message not sent yet/i)).toBeVisible();
    await expect(contact.getByText(/isn't set up yet, so your message wasn't sent/i)).toBeVisible();
    await expect(contact.getByRole("heading", { name: "Message sent." })).toHaveCount(0);

    const tryWhatsApp = contact.getByRole("link", { name: /try whatsapp/i });
    const waHref = await tryWhatsApp.getAttribute("href");
    expect(waHref).toMatch(/^https:\/\/wa\.me\/916355499709\?text=/);
    expect(decodeURIComponent(waHref)).toContain("Full-stack role inquiry");

    const mailto = await contact.getByRole("link", { name: /open in email app/i }).getAttribute("href");
    expect(mailto).toMatch(/^mailto:manojkunwar626@gmail\.com\?subject=/);
    expect(decodeURIComponent(mailto)).toContain("Playwright Reviewer");
  });

  test("resume, external links and section content are all present", async ({
    page,
    request,
  }) => {
    await page.goto("/");

    const resumeLinks = page.getByRole("link", { name: /download résumé/i });
    const resumeCount = await resumeLinks.count();
    expect(resumeCount).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < resumeCount; i += 1) {
      await expect(resumeLinks.nth(i)).toHaveAttribute("href", "/resume.pdf");
      await expect(resumeLinks.nth(i)).toHaveAttribute("download", "Manoj-Kunwar-Resume.pdf");
    }

    const viewLinks = page.getByRole("link", { name: /view résumé/i });
    const viewCount = await viewLinks.count();
    expect(viewCount).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < viewCount; i += 1) {
      await expect(viewLinks.nth(i)).toHaveAttribute("href", "/resume.pdf");
      expect(await viewLinks.nth(i).getAttribute("download")).toBeNull();
      await expect(viewLinks.nth(i)).toHaveAttribute("target", "_blank");
    }
    const resume = await request.get("/resume.pdf");
    expect(resume.status()).toBe(200);
    expect(resume.headers()["content-type"]).toContain("pdf");

    for (const id of ["home", "work", "about", "journey", "stack", "assistant", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    for (const title of ["CareOS", "Wanderlust"]) {
      await expect(page.getByRole("heading", { name: title, exact: true }).first()).toBeVisible();
    }
    for (const retired of ["Rozgar Nepal", "High School Youth Club"]) {
      await expect(page.getByText(retired, { exact: true })).toHaveCount(0);
    }

    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    const external = [...new Set(hrefs.filter((href) => href?.startsWith("http")))];

    expect(external.length).toBeGreaterThanOrEqual(10);
    external.forEach((href) => expect(new URL(href).protocol).toBe("https:"));

    expect(hrefs).toContain("https://github.com/manoj-kunwar/Wanderlust");
    expect(hrefs).toContain("https://github.com/manoj-kunwar/CareOS");
    expect(hrefs).toContain("https://doctor-and-patient.vercel.app/");
    expect(hrefs).toContain("https://doctor-and-patient-admin.vercel.app/");
    expect(hrefs).toContain("https://careos-nmob.onrender.com/api/health");
    expect(hrefs.some((href) => /Rozgar|youth_club/i.test(href || ""))).toBe(false);
    expect(hrefs).toContain("mailto:manojkunwar626@gmail.com");
    expect(hrefs).toContain("https://wa.me/916355499709");
    expect(hrefs).toContain("https://www.linkedin.com/in/manoj-kunwar56");
    expect(hrefs).toContain("https://leetcode.com/u/Manojkunwar/");
    expect(hrefs).toContain("https://www.codechef.com/users/manojkunwar_76");

    // Every button and link has an accessible name.
    const unnamed = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll("a, button"));
      return els
        .filter((el) => {
          const name =
            el.getAttribute("aria-label") ||
            el.textContent?.trim() ||
            el.getAttribute("title");
          return !name;
        })
        .map((el) => el.outerHTML.slice(0, 120));
    });
    expect(unnamed).toEqual([]);
  });

  test("has no horizontal overflow at every key breakpoint from 320px to 1920px", async ({
    page,
  }) => {
    test.setTimeout(120000);
    const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920];

    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
      await page.goto("/");

      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();

      const layout = await page.evaluate(() => {
        const rect = document.querySelector("h1")?.getBoundingClientRect();

        // The header pill hides overflow, so a squeezed CTA would be silently
        // clipped instead of widening the page. Check every visible control.
        const pill = document.querySelector("header > div > div");
        const pillRect = pill?.getBoundingClientRect();
        const headerKids = pill
          ? Array.from(pill.children)
              .filter((el) => {
                const style = getComputedStyle(el);
                const box = el.getBoundingClientRect();
                return style.position !== "absolute" && style.display !== "none" && box.width > 0;
              })
              .map((el) => {
                const box = el.getBoundingClientRect();
                return {
                  label: el.getAttribute("aria-label") || el.tagName,
                  left: box.left,
                  right: box.right,
                };
              })
          : [];

        return {
          overflow:
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
          h1Left: rect?.left ?? 0,
          h1Right: rect?.right ?? 0,
          bodyOverflowX: getComputedStyle(document.body).overflowX,
          headerClipped: pillRect
            ? headerKids
                .filter((k) => k.left < pillRect.left - 0.5 || k.right > pillRect.right + 0.5)
                .map((k) => k.label)
            : ["missing header"],
          headerOverlap: headerKids.some((k, i) => i > 0 && k.left < headerKids[i - 1].right - 0.5),
        };
      });

      expect(layout.overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
      expect(layout.h1Left, `h1 left edge at ${width}px`).toBeGreaterThanOrEqual(0);
      expect(layout.h1Right, `h1 right edge at ${width}px`).toBeLessThanOrEqual(width + 1);
      expect(layout.headerClipped, `clipped header controls at ${width}px`).toEqual([]);
      expect(layout.headerOverlap, `overlapping header controls at ${width}px`).toBe(false);

      if (width < 768) {
        await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
        await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
      } else {
        await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
        await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
      }
    }
  });
});
