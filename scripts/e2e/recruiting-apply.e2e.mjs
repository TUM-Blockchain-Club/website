#!/usr/bin/env node
/**
 * End-to-end test of the recruiting integration against the membership
 * platform's local Supabase stand-in. See docs/recruiting-integration.md.
 *
 *   node scripts/e2e/recruiting-apply.e2e.mjs [scenario ...]
 *
 * Scenarios (default: all of `main`):
 *   main            = popup apply duplicate withdraw closed upcoming switch
 *   popup           pop-up visible while open, countdown matches closes_at
 *   apply           full submission with a ~5 MB PDF (+ desktop/mobile screenshots of every step)
 *   duplicate       same email again is refused
 *   withdraw        preview on GET (nothing changes), decided state, withdraw on POST, already withdrawn, invalid link
 *   closed          deadline passes while filling: deadline message, nothing stored; closed texts
 *   upcoming        upcoming texts, no pop-up, form page shows the opening date
 *   switch          the page switches from upcoming to open at the exact moment, without reload
 *   turnstile-fail  site running with TURNSTILE_SECRET_KEY=2x0000000000000000000000000000000AA: submission refused
 *   fallback        site running with an unreachable SUPABASE_URL: closed fallback renders
 *
 * Environment:
 *   BASE_URL            website (default http://localhost:3101)
 *   PLATFORM_DIR        platform checkout (default /home/user/membership-management-plattform)
 *   LOCAL_STACK_DIR, LOCAL_STACK_PORT_BASE   the stand-in instance (passed to `pnpm local:psql`)
 *   E2E_CYCLE_ID        cycle to (re)create and move around (default sose-2027)
 *   E2E_SCREENSHOT_DIR  screenshots (default /tmp/recruiting-e2e; keep them out of git)
 *
 * Only synthetic data (@example.invalid addresses) is used. It changes the
 * dates of E2E_CYCLE_ID and clears the submission throttle in the stand-in.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3101").replace(/\/$/, "");
const PLATFORM_DIR = process.env.PLATFORM_DIR ?? "/home/user/membership-management-plattform";
const CYCLE_ID = process.env.E2E_CYCLE_ID ?? "sose-2027";
const CYCLE_NAME = process.env.E2E_CYCLE_NAME ?? "Summer semester 2027";
const SHOTS = process.env.E2E_SCREENSHOT_DIR ?? "/tmp/recruiting-e2e";
const PARTITION = `recruiting_applications_${CYCLE_ID.replace(/-/g, "_")}`;
const RUN = Date.now().toString(36);
const EMAIL = `e2e+${RUN}@example.invalid`;
const DESKTOP = { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 };
const MOBILE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true };

fs.mkdirSync(SHOTS, { recursive: true });

// ---------------------------------------------------------------------------- helpers

const psql = (sql) => {
  const result = spawnSync("pnpm", ["-s", "local:psql", "-v", "ON_ERROR_STOP=1", "-At", "-c", sql], {
    cwd: PLATFORM_DIR,
    env: process.env,
    encoding: "utf8",
  });
  if (result.status !== 0) throw new Error(`psql failed: ${result.stderr || result.stdout}`);
  return result.stdout.trim();
};

const sqlString = (value) => `'${String(value).replace(/'/g, "''")}'`;

/** Moves the test cycle: offsets are Postgres intervals relative to now(). */
const setCycle = (opens, closes, screening = "30 days") => {
  psql(`
    insert into recruiting_cycles (id, name, opens_at, closes_at, screening_due_at)
    values (${sqlString(CYCLE_ID)}, ${sqlString(CYCLE_NAME)}, now() + interval '${opens}', now() + interval '${closes}', now() + interval '${screening}')
    on conflict (id) do update set opens_at = excluded.opens_at, closes_at = excluded.closes_at,
      screening_due_at = excluded.screening_due_at, name = excluded.name;
    delete from recruiting_submission_attempts;`);
};

let failures = 0;
const check = (condition, message) => {
  console.log(`${condition ? "  ok  " : "  FAIL"} ${message}`);
  if (!condition) failures++;
};

const shot = async (page, name) => {
  await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
};

const browserOptions = () => {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  // Turnstile loads from challenges.cloudflare.com; local addresses bypass the proxy.
  return proxy ? { proxy: { server: proxy, bypass: "localhost,127.0.0.1" } } : {};
};

// A syntactically valid PDF padded to `size` bytes.
const makePdf = (size) => {
  const head = Buffer.from(
    "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n" +
      "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]>>endobj\ntrailer<</Root 1 0 R>>\n",
  );
  const tail = Buffer.from("\n%%EOF\n");
  const padding = Buffer.alloc(size - head.length - tail.length, "%");
  for (let i = 80; i < padding.length; i += 81) padding[i] = 10;
  const file = path.join(SHOTS, `cv-${size}.pdf`);
  fs.writeFileSync(file, Buffer.concat([head, padding, tail]));
  return file;
};

const CV_SIZE = 5 * 1024 * 1024 - 8 * 1024; // ~5 MB, just under the 5 MB limit

const ANSWERS = {
  full_name: "Erika E2E Mustermann",
  linkedin_url: "linkedin.com/in/e2e-example",
  subject: "Informatics",
  semester: "3",
  blockchain_connection: "Synthetic end-to-end test answer about blockchain.",
  proud_projects: "Synthetic end-to-end test answer about projects.",
  stand_out: "Synthetic end-to-end test answer.",
  hours_per_week: "10",
};

// The radios are visually hidden; people click their pill labels.
const radio = async (page, groupName, label) => {
  const input = page.getByRole("group", { name: groupName, exact: true }).getByLabel(label, { exact: true });
  await input.locator("xpath=..").click();
  if (!(await input.isChecked())) throw new Error(`${groupName}: ${label} not selected`);
};

const next = (page) => page.getByRole("button", { name: "Next", exact: true }).click();

/** Fills every step; screenshots each one with `prefix` (desktop, and mobile when given). */
const fillForm = async (page, { email, cvFile, prefix = null }) => {
  const snap = async (name) => prefix && shot(page, `${prefix}-${name}`);
  await page.locator("#field-full_name").waitFor();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#field-full_name").waitFor();
  await snap("1-about-you-empty");

  // Step 1, also checks validation with an empty step.
  await next(page);
  const summary = page.getByTestId("apply-error-summary");
  await summary.waitFor();
  if (prefix) {
    check(await summary.evaluate((el) => el === document.activeElement), "error summary receives focus");
    await snap("1-about-you-errors");
  }
  await page.fill("#field-full_name", ANSWERS.full_name);
  await page.fill("#field-email", email);
  await page.fill("#field-linkedin_url", ANSWERS.linkedin_url);
  await radio(page, "Are you located in Munich for the upcoming semester?", "No");
  await page.locator("#field-motivation_remote").waitFor();
  if (prefix) check(true, "conditional motivation question appears when not in Munich");
  await page.fill("#field-motivation_remote", "Synthetic test: I would move to Munich.");
  await snap("1-about-you-filled");
  await next(page);

  // Step 2
  await page.locator("#field-university").waitFor();
  await page.selectOption("#field-university", "Other");
  await page.fill("#field-university_other", "Example University");
  await page.fill("#field-subject", ANSWERS.subject);
  await page.selectOption("#field-degree", "Master");
  await page.selectOption("#field-semester", ANSWERS.semester);
  await snap("2-studies");
  await next(page);

  // Step 3
  await page.locator("#field-blockchain_connection").waitFor();
  await page.fill("#field-blockchain_connection", ANSWERS.blockchain_connection);
  await page.fill("#field-proud_projects", ANSWERS.proud_projects);
  await page.fill("#field-stand_out", ANSWERS.stand_out);
  await radio(page, "Have you ever taken part in a Hackathon or something similar before?", "Yes");
  await page.fill("#field-hackathon_experience", "Synthetic hackathon experience.");
  await snap("3-your-story");
  await next(page);

  // Step 4: ratings for every department
  await page.locator("#field-hours_per_week").waitFor();
  const departments = ["Marketing", "Legal & Finance", "Industry", "IT & Development", "Web3 Talents", "External Relations", "Research"];
  for (const [index, department] of departments.entries()) {
    await radio(page, department, String(index % 6));
  }
  await page.fill("#field-hours_per_week", "41");
  await next(page);
  await summary.waitFor();
  if (prefix) {
    check((await summary.innerText()).includes("between 1 and 40"), "hours outside 1–40 are refused client-side");
    await snap("4-departments-error");
  }
  await page.fill("#field-hours_per_week", ANSWERS.hours_per_week);
  await page.locator("#field-onboarding_available").check();
  await snap("4-departments");
  await next(page);

  // Step 5
  await page.locator("#field-cv").waitFor();
  await page.setInputFiles("#field-cv", cvFile);
  await page.locator("#field-privacy_consent").check();
  return snap;
};

const waitForTurnstile = (page) =>
  page.waitForFunction(
    () => document.querySelector('[name="cf-turnstile-response"]')?.value,
    null,
    { timeout: 30_000 },
  );

const submit = async (page) => {
  await page.getByRole("button", { name: "Submit application" }).click();
  await Promise.race([
    page.getByTestId("apply-success").waitFor({ timeout: 60_000 }),
    page.getByTestId("apply-error-summary").waitFor({ timeout: 60_000 }),
  ]);
};

/**
 * Opens `url` and reloads until `selector` shows: date changes reach the pages
 * within the 60-second cache (plus one render). Returns the seconds it took.
 */
const gotoUntil = async (page, url, selector, timeoutMs = 90_000) => {
  const started = Date.now();
  await page.goto(url);
  while (true) {
    if ((await page.locator(selector).count()) > 0) return Math.round((Date.now() - started) / 1000);
    if (Date.now() - started > timeoutMs) throw new Error(`${selector} not shown on ${url} after ${timeoutMs / 1000} s`);
    await page.waitForTimeout(5000);
    await page.reload();
  }
};

const countApplications = () => Number(psql(`select count(*) from ${PARTITION}`));

const state = { reference: null, email: null };

// The application from `apply` (this run, else the latest earlier e2e one).
const lastApplication = () => {
  if (state.reference) return { reference: state.reference, email: state.email };
  const [reference, email] = psql(
    `select reference, email from ${PARTITION} where email like 'e2e+%' and outcome is null order by created_at desc limit 1`,
  ).split("|");
  if (!reference) throw new Error("No e2e application yet: run the `apply` scenario first.");
  return { reference, email };
};

// ---------------------------------------------------------------------------- scenarios

const scenarios = {
  async popup(browser) {
    console.log("popup");
    setCycle("-1 day", "3 days 5 hours 7 minutes");
    const closesAt = Date.parse(psql(`select to_json(closes_at)#>>'{}' from recruiting_cycles where id = ${sqlString(CYCLE_ID)}`));
    // The pop-up reads /api/recruiting/cycle, cached for up to 60 s: wait for the new date.
    for (const started = Date.now(); ; ) {
      const body = await fetch(`${BASE_URL}/api/recruiting/cycle`).then((res) => res.json());
      if (Date.parse(body.cycle?.closesAt ?? "") === closesAt) break;
      if (Date.now() - started > 90_000) throw new Error("new closes_at did not reach /api/recruiting/cycle");
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
    for (const [label, options] of [["desktop", DESKTOP], ["mobile", MOBILE]]) {
      const context = await browser.newContext(options);
      const page = await context.newPage();
      await page.goto(`${BASE_URL}/`);
      const dialog = page.getByRole("dialog");
      await dialog.waitFor({ timeout: 15_000 });
      const text = await dialog.innerText();
      check(/Apply now/.test(text), `${label}: pop-up has "Apply now"`);
      const left = closesAt - Date.now();
      const days = Number(/(\d+)\s+days/i.exec(text)?.[1]);
      const hours = Number(/(\d+)\s+hours/i.exec(text)?.[1]);
      check(days === Math.floor(left / 86_400_000) && hours === Math.floor(left / 3_600_000) % 24, `${label}: countdown shows ${days} days ${hours} hours`);
      check(
        (await dialog.getByRole("link", { name: "Apply now" }).getAttribute("href")) === "/membership/apply",
        `${label}: pop-up links to /membership/apply`,
      );
      await page.waitForTimeout(800);
      await shot(page, `popup-open-${label}`);
      await context.close();
    }
  },

  async apply(browser) {
    console.log("apply");
    setCycle("-1 day", "3 days");
    const cvFile = makePdf(CV_SIZE);
    const before = countApplications();

    // Mobile walk-through screenshots (not submitted).
    {
      const context = await browser.newContext(MOBILE);
      const page = await context.newPage();
      await page.goto(`${BASE_URL}/membership/apply`);
      const snap = await fillForm(page, { email: `mobile+${RUN}@example.invalid`, cvFile, prefix: "apply-mobile" });
      await waitForTurnstile(page);
      await snap("5-cv-consent");
      await context.close();
    }

    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/membership/apply`);
    const snap = await fillForm(page, { email: EMAIL, cvFile, prefix: "apply-desktop" });

    // Draft survives a reload (except the file), then refill the file.
    await page.reload();
    await page.locator("#field-cv").waitFor();
    check(true, "draft restored on the last step after reload");
    await page.setInputFiles("#field-cv", cvFile);
    check(await page.locator("#field-privacy_consent").isChecked(), "draft keeps the consent tick");
    await waitForTurnstile(page);
    await snap("5-cv-consent");
    await submit(page);
    const success = page.getByTestId("apply-success");
    check(await success.isVisible(), "submission succeeds");
    const reference = (await page.getByTestId("apply-reference").innerText()).trim();
    state.reference = reference;
    state.email = EMAIL;
    check(/^TBC-/.test(reference), `reference number shown (${reference})`);
    check((await success.innerText()).includes("withdraw"), "success page mentions the withdraw link email");
    await shot(page, "apply-desktop-6-success");
    check(
      (await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("tbc-application-draft")).length)) === 0,
      "draft cleared after success",
    );
    await context.close();

    const row = psql(
      `select a.email, a.cv_path, a.source, a.stage, a.hours_per_week, a.in_munich, a.motivation_remote is not null,
              a.department_ratings->>'IT & Development', a.linkedin_url, (o.metadata->>'size')
         from ${PARTITION} a left join storage.objects o on o.bucket_id = 'recruiting-cvs' and o.name = a.cv_path
        where a.reference = ${sqlString(reference)}`,
    ).split("|");
    check(countApplications() === before + 1, `one row added to ${PARTITION}`);
    check(row[0] === EMAIL, "email stored");
    check(/^incoming\/[0-9a-f-]+\.pdf$/.test(row[1]), `CV path ${row[1]}`);
    check(row[2] === "website" && row[3] === "applied", "source website, stage applied");
    check(row[4] === "10" && row[5] === "f" && row[6] === "t", "number, yes/no and conditional answers stored");
    check(row[7] === "3", "department rating stored");
    check(row[8] === "https://linkedin.com/in/e2e-example", "bare LinkedIn link normalized");
    check(Number(row[9]) === CV_SIZE, `CV of ${CV_SIZE} bytes in storage`);
    const message = psql(
      `select m.state || '|' || m.template_key from recruiting_messages m join ${PARTITION} a on a.id = m.application_id
        where a.reference = ${sqlString(reference)}`,
    );
    check(message === "queued|application_received", "application_received message queued");
  },

  async duplicate(browser) {
    console.log("duplicate");
    setCycle("-1 day", "3 days");
    const cvFile = makePdf(200 * 1024);
    const before = countApplications();
    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/membership/apply`);
    await fillForm(page, { email: lastApplication().email.toUpperCase(), cvFile });
    await waitForTurnstile(page);
    await submit(page);
    const text = await page.getByTestId("apply-error-summary").innerText();
    check(text.includes("You have already applied with this email"), "duplicate email refused with the recruiting@ hint");
    check(await page.locator("#field-email").isVisible(), "form jumps to the email field's step");
    await shot(page, "duplicate-email");
    check(countApplications() === before, "nothing stored for the duplicate");
    await context.close();
  },

  async withdraw(browser) {
    console.log("withdraw");
    const { reference } = lastApplication();
    const link = psql(
      `select m.variables->>'withdraw_link' from recruiting_messages m join ${PARTITION} a on a.id = m.application_id
        where a.reference = ${sqlString(reference)} and m.template_key = 'application_received'`,
    );
    const token = new URL(link).searchParams.get("token");
    check(/^[0-9a-f]{64}$/.test(token ?? ""), "withdraw token read from the queued message");
    const outcome = () => psql(`select coalesce(outcome::text, 'none') from ${PARTITION} where reference = ${sqlString(reference)}`);

    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/membership/withdraw?token=${token}`);
    check((await page.locator("main").innerText()).includes("Withdraw your application for the summer semester 2027?"), "preview asks for confirmation");
    check(outcome() === "none", "opening the link (GET) changes nothing");
    await shot(page, "withdraw-preview");

    psql(`update ${PARTITION} set outcome = 'accepted', outcome_at = now() where reference = ${sqlString(reference)}`);
    await page.reload();
    check((await page.locator("[data-withdraw-status]").getAttribute("data-withdraw-status")) === "decided", "decided state");
    await shot(page, "withdraw-decided");
    psql(`update ${PARTITION} set outcome = null, outcome_at = null where reference = ${sqlString(reference)}`);

    await page.reload();
    await page.getByRole("button", { name: "Withdraw my application" }).click();
    await page.locator('[data-withdraw-status="withdrawn"]').waitFor();
    check(outcome() === "withdrawn", "button POST withdraws");
    check(!(await page.locator("main").innerText()).includes("Withdraw your application for"), "the confirmation question is gone after withdrawing");
    await shot(page, "withdraw-done");
    await page.reload();
    check((await page.locator("[data-withdraw-status]").getAttribute("data-withdraw-status")) === "withdrawn", "already withdrawn state");
    await page.goto(`${BASE_URL}/membership/withdraw?token=${"0".repeat(64)}`);
    check((await page.locator("[data-withdraw-status]").getAttribute("data-withdraw-status")) === "invalid", "invalid link state");
    await shot(page, "withdraw-invalid");
    await context.close();
  },

  async closed(browser) {
    console.log("closed");
    setCycle("-1 day", "3 days");
    const cvFile = makePdf(100 * 1024);
    const before = countApplications();
    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/membership/apply`);
    await fillForm(page, { email: `late+${RUN}@example.invalid`, cvFile });
    await waitForTurnstile(page);
    // The deadline passes while the applicant is on the last step.
    setCycle("-2 days", "-1 minute");
    await submit(page);
    const text = await page.getByTestId("apply-error-summary").innerText();
    check(text.includes("The deadline for the summer semester 2027 intake has passed"), "deadline message after closes_at");
    await shot(page, "closed-deadline-passed");
    check(countApplications() === before, "nothing stored after the deadline");

    const seconds = await gotoUntil(page, `${BASE_URL}/membership`, '[data-recruiting-phase="closed"]');
    check(seconds <= 70, `membership page shows the closed state ${seconds} s after the date change`);
    const status = page.locator('[data-recruiting-phase="closed"]').first();
    check(
      (await status.innerText()).includes("Applications for the summer semester 2027 are closed. The next intake is the winter semester 2027/28"),
      "membership page shows closed text with the next intake",
    );
    await page.waitForTimeout(2500);
    check((await page.getByRole("dialog").count()) === 0, "no pop-up while closed");
    await shot(page, "closed-membership");
    await gotoUntil(page, `${BASE_URL}/membership/apply`, '[data-recruiting-phase="closed"]');
    check((await page.locator("#field-full_name").count()) === 0, "form page shows no form while closed");
    await shot(page, "closed-apply-page");
    await context.close();
  },

  async upcoming(browser) {
    console.log("upcoming");
    setCycle("2 days", "9 days");
    for (const [label, options] of [["desktop", DESKTOP], ["mobile", MOBILE]]) {
      const context = await browser.newContext(options);
      const page = await context.newPage();
      await gotoUntil(page, `${BASE_URL}/membership`, '[data-recruiting-phase="upcoming"]');
      const status = page.locator('[data-recruiting-phase="upcoming"]').first();
      check(/Applications for the summer semester 2027 open on \w+day, \d+ \w+ 20\d\d at \d\d:\d\d/.test(await status.innerText()), `${label}: upcoming text`);
      check((await page.getByRole("link", { name: "Get notified" }).count()) > 0, `${label}: newsletter CTA`);
      await page.waitForTimeout(2500);
      check((await page.getByRole("dialog").count()) === 0, `${label}: no pop-up before opening`);
      await shot(page, `upcoming-membership-${label}`);
      await gotoUntil(page, `${BASE_URL}/membership/apply`, '[data-recruiting-phase="upcoming"]');
      await shot(page, `upcoming-apply-${label}`);
      await context.close();
    }
  },

  async switch(browser) {
    console.log("switch");
    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    setCycle("100 seconds", "3 days");
    const opensAt = Date.parse(psql(`select to_json(opens_at)#>>'{}' from recruiting_cycles where id = ${sqlString(CYCLE_ID)}`));
    // Wait until the page has the new dates (cached for up to 60 s).
    const started = Date.now();
    await page.goto(`${BASE_URL}/membership/apply`);
    while (
      Date.parse((await page.locator('[data-recruiting-phase="upcoming"]').first().getAttribute("data-opens-at", { timeout: 1000 }).catch(() => null)) ?? "") !== opensAt
    ) {
      if (Date.now() - started > 80_000) throw new Error("new opens_at did not reach the page");
      await page.waitForTimeout(5000);
      await page.reload();
    }
    check(Date.now() < opensAt, "form page shows upcoming (new date) before opens_at");
    await page.locator("#field-full_name").waitFor({ timeout: 120_000 });
    const lag = Date.now() - opensAt;
    check(lag >= 0 && lag < 2000, `form appears ${lag} ms after opens_at`);
    await page.goto(`${BASE_URL}/`);
    await page.getByRole("dialog").waitFor({ timeout: 15_000 });
    check(true, "pop-up shows after opening");
    await context.close();
  },

  async "turnstile-fail"(browser) {
    console.log("turnstile-fail (site must run with the failing secret 2x0000000000000000000000000000000AA)");
    setCycle("-1 day", "3 days");
    const before = countApplications();
    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/membership/apply`);
    await fillForm(page, { email: `turnstile+${RUN}@example.invalid`, cvFile: makePdf(100 * 1024) });
    await waitForTurnstile(page);
    await submit(page);
    check((await page.getByTestId("apply-error-summary").innerText()).includes("spam check failed"), "failing Turnstile refused");
    await shot(page, "turnstile-failed");
    check(countApplications() === before, "nothing stored");
    await context.close();
  },

  async fallback(browser) {
    console.log("fallback (site must run with an unreachable SUPABASE_URL)");
    const context = await browser.newContext(DESKTOP);
    const page = await context.newPage();
    for (const route of ["/", "/membership", "/membership/apply", "/about"]) {
      const response = await page.goto(`${BASE_URL}${route}`);
      check(response?.status() === 200, `${route} renders (HTTP ${response?.status()})`);
    }
    await page.goto(`${BASE_URL}/membership`);
    const status = page.locator('[data-recruiting-phase="closed"]').first();
    await status.waitFor();
    check((await status.innerText()).includes("The next intake is the"), "closed fallback text");
    await shot(page, "fallback-membership");
    await page.goto(`${BASE_URL}/membership/apply`);
    await shot(page, "fallback-apply");
    await context.close();
  },
};

const MAIN = ["popup", "apply", "duplicate", "withdraw", "closed", "upcoming", "switch"];

const main = async () => {
  const requested = process.argv.slice(2);
  const names = requested.length === 0 || requested.includes("main") ? MAIN : requested;
  const browser = await chromium.launch(browserOptions());
  try {
    for (const name of names) {
      if (!scenarios[name]) throw new Error(`Unknown scenario ${name}`);
      await scenarios[name](browser);
    }
  } finally {
    await browser.close();
    if (!requested.some((n) => n === "fallback")) {
      try {
        setCycle("-1 day", "3 days"); // leave the cycle open for manual testing
      } catch {
        // stand-in not running
      }
    }
  }
  console.log(failures === 0 ? `\nAll checks passed. Screenshots: ${SHOTS}` : `\n${failures} check(s) failed. Screenshots: ${SHOTS}`);
  process.exit(failures === 0 ? 0 : 1);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
