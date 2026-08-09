/**
 * Automates logging into your own societyeasy.com account and saves the
 * resulting session (cookies/local storage) to disk for reuse.
 *
 * Required environment variables:
 *   SOCIETYEASY_EMAIL    - your account email/username
 *   SOCIETYEASY_PASSWORD - your account password
 *
 * Usage:
 *   SOCIETYEASY_EMAIL=you@example.com SOCIETYEASY_PASSWORD=secret \
 *     pnpm login:societyeasy
 *
 * NOTE: The CSS selectors below are best-effort guesses at a typical login
 * form. They were not verified against the live page, since this
 * environment cannot reach societyeasy.com. Inspect the real form (browser
 * devtools) and adjust the selectors if the login fails.
 */

import { chromium, type Browser } from 'playwright';

const LOGIN_URL = 'https://societyeasy.com/auth/login';
const SESSION_FILE = 'societyeasy-session.json';
const NAVIGATION_TIMEOUT_MS = 15_000;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function login(): Promise<void> {
  const email = requireEnv('SOCIETYEASY_EMAIL');
  const password = requireEnv('SOCIETYEASY_PASSWORD');

  const browser: Browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded' });

    const emailField = page
      .locator('input[type="email"], input[name="email"], input[name="username"]')
      .first();
    const passwordField = page.locator('input[type="password"], input[name="password"]').first();
    const submitButton = page
      .locator('button[type="submit"], button:has-text("Log in"), button:has-text("Login")')
      .first();

    await emailField.fill(email);
    await passwordField.fill(password);

    await Promise.all([
      page.waitForURL((url) => !url.pathname.includes('/auth/login'), {
        timeout: NAVIGATION_TIMEOUT_MS,
      }),
      submitButton.click(),
    ]);

    await context.storageState({ path: SESSION_FILE });
    console.log(`Login succeeded. Session saved to ${SESSION_FILE}`);
  } finally {
    await browser.close();
  }
}

login().catch((error: unknown) => {
  console.error('Login failed:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
