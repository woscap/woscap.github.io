const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://woscap.github.io/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(
      () => crossOriginIsolated && !!navigator.serviceWorker?.controller,
      null,
      { timeout: 20000 },
    );
    const result = await page.evaluate(() => ({
      isolated: crossOriginIsolated,
      controlled: !!navigator.serviceWorker.controller,
      title: document.title,
    }));
    if (result.title !== 'woscap') throw new Error('Unexpected page title');
    console.log(result);
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
