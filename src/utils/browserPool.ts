import puppeteer, { Browser } from "puppeteer";

let browser: Browser | null = null;

/**
 * Return a shared Browser instance, creating one if needed.
 * Closes and recreates the browser if it has become disconnected.
 */
async function getBrowser(): Promise<Browser> {
  if (browser && browser.connected) return browser;
  browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  return browser;
}

/**
 * Run a Puppeteer task with guaranteed cleanup.
 * Previously, thrown errors left pages and sometimes browsers open,
 * causing the Node process to exhaust file descriptors under load.
 */
export async function withPage<T>(
  task: (page: import("puppeteer").Page) => Promise<T>
): Promise<T> {
  const b = await getBrowser();
  const page = await b.newPage();
  try {
    return await task(page);
  } finally {
    await page.close().catch(() => {}); // always close even on error
  }
}
