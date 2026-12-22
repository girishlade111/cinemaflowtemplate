import fs from "fs";
import path from "path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const SHOT_DIR = path.join(process.cwd(), "research", "reports", "screenshots");
const REPORT_PATH = path.join(process.cwd(), "research", "reports", "e2e-results.json");

const ROUTES = [
  "/",
  "/home/01",
  "/home/02",
  "/home/03",
  "/layouts",
  "/about",
  "/team",
  "/team/elena-vance",
  "/services",
  "/services/commercial-production",
  "/work",
  "/work/grid",
  "/work/editorial",
  "/work/meridian-drift",
  "/journal",
  "/journal/grid",
  "/journal/editorial",
  "/journal/preparing-a-professional-film-production-schedule",
  "/journal/category/cinematography",
  "/careers",
  "/careers/creative-director",
  "/contact",
  "/coming-soon",
  "/protected",
  "/style-guide",
  "/licenses",
  "/changelog",
];

const SCREENSHOT_TARGETS = [
  { route: "/", name: "home-01-desktop", width: 1440, height: 900, fullPage: true },
  { route: "/", name: "home-01-mobile", width: 390, height: 844, fullPage: true },
  { route: "/home/02", name: "home-02-desktop", width: 1440, height: 900, fullPage: true },
  { route: "/home/03", name: "home-03-desktop", width: 1440, height: 900, fullPage: false },
  { route: "/work", name: "work-desktop", width: 1440, height: 900, fullPage: true },
  { route: "/work/meridian-drift", name: "case-study-desktop", width: 1440, height: 900, fullPage: false },
  { route: "/about", name: "about-desktop", width: 1440, height: 900, fullPage: true },
  { route: "/journal", name: "journal-desktop", width: 1440, height: 900, fullPage: false },
  { route: "/contact", name: "contact-desktop", width: 1440, height: 900, fullPage: true },
  { route: "/style-guide", name: "style-guide-desktop", width: 1440, height: 900, fullPage: false },
  { route: "/this-route-does-not-exist", name: "not-found-desktop", width: 1440, height: 900, fullPage: false },
];

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  const results = {
    baseUrl: BASE_URL,
    timestamp: new Date().toISOString(),
    routeChecks: [],
    interactions: [],
    responsiveChecks: [],
    axeViolations: [],
    consoleErrors: [],
    failedRequests: [],
    brokenImages: [],
    screenshots: [],
  };

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      results.consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });
  page.on("requestfailed", (req) => {
    if (!req.url().includes("favicon.ico")) {
      results.failedRequests.push({ url: req.url(), failure: req.failure()?.errorText });
    }
  });

  // 1. Verify every route HTTP status and broken images
  for (const route of ROUTES) {
    const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const status = res?.status() ?? 0;
    const h1Count = await page.locator("h1").count();
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 150));
      window.scrollTo(0, 0);
      await Promise.all(
        Array.from(document.querySelectorAll("img")).map((img) => {
          img.loading = "eager";
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          });
        })
      );
    });
    const brokenImgs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
    });
    if (brokenImgs.length > 0) {
      results.brokenImages.push({ route, brokenImgs });
    }
    results.routeChecks.push({ route, status, h1Count, ok: status === 200 && brokenImgs.length === 0 });
    console.log(`ROUTE ${status} ${route} (h1=${h1Count}, brokenImgs=${brokenImgs.length})`);
  }

  // 2. Verify genuine 404 status
  const notFoundRes = await page.goto(`${BASE_URL}/this-route-does-not-exist`, { waitUntil: "networkidle" });
  results.routeChecks.push({
    route: "/this-route-does-not-exist",
    status: notFoundRes?.status() ?? 0,
    ok: (notFoundRes?.status() ?? 0) === 404,
  });

  // 3. Responsive horizontal overflow check across key widths
  for (const vp of [
    { width: 320, height: 640 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(vp);
    for (const route of ["/", "/work", "/contact", "/about", "/style-guide"]) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      results.responsiveChecks.push({ route, width: vp.width, overflow });
      if (overflow) {
        console.log(`OVERFLOW ${route} at ${vp.width}px`);
      }
    }
  }

  // 4. Interaction tests
  await page.setViewportSize({ width: 1440, height: 900 });

  // 4a. Expanded menu open + Escape close
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open full navigation menu" }).click();
  const drawerVisible = await page.getByRole("dialog", { name: "Full site navigation" }).isVisible();
  await page.keyboard.press("Escape");
  const drawerClosed = !(await page.getByRole("dialog", { name: "Full site navigation" }).isVisible());
  results.interactions.push({ test: "expanded-menu-open-escape", passed: drawerVisible && drawerClosed });

  // 4b. Showreel modal open + Escape close
  await page.getByRole("button", { name: "Play reel" }).click();
  const modalVisible = await page.getByRole("dialog").isVisible();
  await page.keyboard.press("Escape");
  const modalClosed = !(await page.getByRole("dialog").isVisible());
  results.interactions.push({ test: "showreel-modal-open-escape", passed: modalVisible && modalClosed });

  // 4c. Portfolio filter
  await page.goto(`${BASE_URL}/work`, { waitUntil: "networkidle" });
  const beforeCount = await page.locator("article.project-card").count();
  await page.getByRole("button", { name: "Documentary", exact: true }).click();
  const afterCount = await page.locator("article.project-card").count();
  results.interactions.push({
    test: "portfolio-category-filter",
    passed: beforeCount === 6 && afterCount > 0 && afterCount < beforeCount,
    detail: `before=${beforeCount}, after=${afterCount}`,
  });

  // 4d. Office carousel & FAQ accordion on /about
  await page.goto(`${BASE_URL}/about`, { waitUntil: "networkidle" });
  await page.getByRole("tab", { name: /London/i }).click();
  const londonVisible = await page.getByText("Shoreditch Screening Room (Demo)").isVisible();
  const faqBtn = page.getByRole("button", { name: "How early should a project be scheduled?" });
  await faqBtn.click();
  const faqExpanded = (await faqBtn.getAttribute("aria-expanded")) === "true";
  results.interactions.push({
    test: "office-carousel-and-faq",
    passed: londonVisible && faqExpanded,
  });

  // 4e. Contact custom select + validation + development submit
  await page.goto(`${BASE_URL}/contact`, { waitUntil: "networkidle" });
  await page.getByLabel(/Full name/i).fill("Taylor Morgan");
  await page.getByLabel(/Email address/i).first().fill("taylor@studio.example");
  await page.getByLabel(/Desired timeline/i).fill("Q3 2027");
  await page.getByRole("combobox", { name: /Project type/i }).click();
  await page.getByRole("option", { name: "Documentary Film" }).click();
  await page.getByLabel(/Project description/i).fill("Short documentary following architectural restoration crew across two weeks.");
  await page.getByRole("checkbox", { name: /development mode/i }).check();
  await page.getByRole("button", { name: "Submit project brief" }).click();
  await page.getByText(/Demo inquiry validated/i).waitFor({ timeout: 5000 });
  results.interactions.push({ test: "contact-form-custom-select-and-submit", passed: true });

  // 5. Axe accessibility audit on key routes
  for (const route of ["/", "/work", "/about", "/journal", "/contact", "/style-guide"]) {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const serious = axe.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    results.axeViolations.push({
      route,
      total: axe.violations.length,
      seriousOrCritical: serious.length,
      violations: serious.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })),
    });
    console.log(`AXE ${route}: total=${axe.violations.length}, serious=${serious.length}`);
  }

  // 6. Reduced-motion smoke check
  const rmContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const rmPage = await rmContext.newPage();
  await rmPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  const rmOpacity = await rmPage.evaluate(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    return els.every((el) => Number.parseFloat(getComputedStyle(el).opacity) >= 0.95);
  });
  results.interactions.push({ test: "reduced-motion-all-reveals-visible", passed: rmOpacity });
  await rmContext.close();

  // 7. Screenshots (wait for all images decoded cleanly)
  for (const target of SCREENSHOT_TARGETS) {
    await page.setViewportSize({ width: target.width, height: target.height });
    await page.goto(`${BASE_URL}${target.route}`, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.querySelectorAll("img")).map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          });
        })
      );
    });
    await page.waitForTimeout(350);
    const outPath = path.join(SHOT_DIR, `${target.name}.png`);
    await page.screenshot({ path: outPath, fullPage: target.fullPage });
    results.screenshots.push({ route: target.route, path: outPath, width: target.width, height: target.height });
  }

  fs.writeFileSync(REPORT_PATH, JSON.stringify(results, null, 2));
  await browser.close();

  const failedRoutes = results.routeChecks.filter((r) => !r.ok);
  const failedInteractions = results.interactions.filter((i) => !i.passed);
  const overflows = results.responsiveChecks.filter((c) => c.overflow);
  console.log(
    `SUMMARY routes=${results.routeChecks.length - failedRoutes.length}/${results.routeChecks.length}, interactions=${results.interactions.length - failedInteractions.length}/${results.interactions.length}, overflows=${overflows.length}, brokenImgs=${results.brokenImages.length}, consoleErrs=${results.consoleErrors.length}`
  );
  if (failedRoutes.length > 0 || failedInteractions.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
