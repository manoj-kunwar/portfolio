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
    // 2 portraits + 4 project covers are all visible on the page.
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

    // Secondary project card opens the same sheet.
    await page.getByRole("button", { name: /read the rozgar nepal case study/i }).click();
    const secondDialog = page.getByRole("dialog");
    await expect(secondDialog).toBeVisible();
    await expect(secondDialog.getByText("One application per role")).toBeVisible();
    await expect(secondDialog.getByRole("heading", { name: "Rozgar Nepal", level: 2 })).toBeVisible();
    await secondDialog.getByRole("button", { name: "Close case study" }).click();
    await expect(secondDialog).toHaveCount(0);
  });

  test("toolkit tabs switch by click and keyboard, and contact form validates and composes a draft", async ({
    page,
  }) => {
    await page.goto("/");

    // Toolkit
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

    // Contact — invalid submission first
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await clickCentered(page.getByRole("button", { name: /compose message/i }));
    await expect(page.getByText(/please enter your name/i)).toBeVisible();
    await expect(page.getByText(/please enter a valid email address/i)).toBeVisible();
    await expect(page.getByText(/please add a short subject/i)).toBeVisible();
    await expect(page.getByText(/tell me a little more/i)).toBeVisible();

    // Contact — valid submission composes the draft
    await page.getByLabel("Name").fill("Playwright Reviewer");
    await page.getByLabel("Email").fill("qa@example.com");
    await page.getByLabel("Subject").fill("Full-stack role inquiry");
    await page.getByLabel("Message").fill(
      "Hello Manoj, this is an end-to-end test message about a full-stack role."
    );
    await clickCentered(page.getByRole("button", { name: /compose message/i }));
    await expect(page.getByText(/your message is ready/i)).toBeVisible();
    const mailto = await page.getByRole("link", { name: /open in email app/i }).getAttribute("href");
    expect(mailto).toMatch(/^mailto:manojkunwar626@gmail\.com\?subject=/);
    expect(decodeURIComponent(mailto)).toContain("Full-stack role inquiry");
    expect(decodeURIComponent(mailto)).toContain("Playwright Reviewer");

    await clickCentered(page.getByRole("button", { name: /write another message/i }));
    await expect(page.getByRole("button", { name: /compose message/i })).toBeVisible();
  });

  test("resume, external links and section content are all present", async ({
    page,
    request,
  }) => {
    await page.goto("/");

    const resumeLink = page.getByRole("link", { name: /download résumé/i });
    await expect(resumeLink).toHaveAttribute("href", "/resume.pdf");
    const resume = await request.get("/resume.pdf");
    expect(resume.status()).toBe(200);
    expect(resume.headers()["content-type"]).toContain("pdf");

    for (const id of ["home", "work", "about", "journey", "stack", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    for (const title of ["CareOS", "Wanderlust", "Rozgar Nepal", "High School Youth Club"]) {
      await expect(page.getByRole("heading", { name: title, exact: true }).first()).toBeVisible();
    }

    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    const external = [...new Set(hrefs.filter((href) => href?.startsWith("http")))];

    expect(external.length).toBeGreaterThanOrEqual(15);
    external.forEach((href) => expect(new URL(href).protocol).toBe("https:"));

    expect(hrefs).toContain("https://github.com/manoj-kunwar/Wanderlust");
    expect(hrefs).toContain("https://github.com/manoj-kunwar/CareOS");
    expect(hrefs).toContain("https://github.com/manoj-kunwar/Rozgar");
    expect(hrefs).toContain("https://github.com/manoj-kunwar/youth_club");
    expect(hrefs).toContain("mailto:manojkunwar626@gmail.com");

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
        return {
          overflow:
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
          h1Left: rect?.left ?? 0,
          h1Right: rect?.right ?? 0,
          bodyOverflowX: getComputedStyle(document.body).overflowX,
        };
      });

      expect(layout.overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
      expect(layout.h1Left, `h1 left edge at ${width}px`).toBeGreaterThanOrEqual(0);
      expect(layout.h1Right, `h1 right edge at ${width}px`).toBeLessThanOrEqual(width + 1);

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
