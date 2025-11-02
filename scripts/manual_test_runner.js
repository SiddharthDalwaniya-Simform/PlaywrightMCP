const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = path.resolve(__dirname, '..', 'artifacts', 'manual');
if (!fs.existsSync(ARTIFACT_DIR)) fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

(async() => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        console.log('Navigating to Flipkart...');
        await page.goto('https://www.flipkart.com', { waitUntil: 'networkidle', timeout: 60000 });

        // Attempt to close login modal (common Flipkart selector)
        try {
            const closeBtn = page.locator('button._2KpZ6l._2doB4z');
            if (await closeBtn.count() > 0) {
                if (await closeBtn.first().isVisible()) {
                    await closeBtn.first().click();
                    console.log('Closed login modal (._2KpZ6l._2doB4z)');
                }
            } else {
                // fallback to text '✕'
                const closeByText = page.locator('button:has-text("✕")');
                if (await closeByText.count() > 0 && await closeByText.first().isVisible()) {
                    await closeByText.first().click();
                    console.log('Closed login modal (✕)');
                }
            }
        } catch (e) {
            console.log('No login modal to close or close failed:', e.message);
        }

        // Wait for essential element (search box)
        try {
            const search = page.getByPlaceholder('Search for Products, Brands and More');
            await search.waitFor({ state: 'visible', timeout: 15000 });
            console.log('Search box visible');
        } catch (e) {
            console.warn('Search box not visible within timeout:', e.message);
        }

        // Functional screenshot (homepage)
        const functionalShot = path.join(ARTIFACT_DIR, 'functional_home.png');
        await page.screenshot({ path: functionalShot, fullPage: true });
        console.log('Saved functional screenshot:', functionalShot);

        // UI screenshot (header area)
        try {
            const header = page.locator('header');
            if (await header.count() > 0) {
                const uiShot = path.join(ARTIFACT_DIR, 'ui_header.png');
                await header.first().screenshot({ path: uiShot });
                console.log('Saved UI header screenshot:', uiShot);
            } else {
                console.warn('Header selector not found; saving a top-of-page crop instead');
                await page.screenshot({ path: path.join(ARTIFACT_DIR, 'ui_top.png'), clip: { x: 0, y: 0, width: 1200, height: 300 } });
            }
        } catch (e) {
            console.warn('UI screenshot failed:', e.message);
        }

        // Performance metrics via page.evaluate
        const perf = await page.evaluate(() => {
            const nav = performance.getEntriesByType('navigation')[0] || {};
            const fcp = performance.getEntriesByName('first-contentful-paint')[0] || {};
            const fp = performance.getEntriesByName('first-paint')[0] || {};
            return {
                url: location.href,
                timing: {
                    loadEventEnd: nav.loadEventEnd || 0,
                    domContentLoadedEventEnd: nav.domContentLoadedEventEnd || 0,
                    fetchStart: nav.fetchStart || 0,
                },
                paint: {
                    firstPaint: fp.startTime || 0,
                    firstContentfulPaint: fcp.startTime || 0
                },
                userAgent: navigator.userAgent
            };
        });
        fs.writeFileSync(path.join(ARTIFACT_DIR, 'performance.json'), JSON.stringify(perf, null, 2));
        console.log('Saved performance metrics');

        // Security checks: protocol and response headers using the request API
        try {
            // Use the context's request to fetch the same page URL
            const url = page.url();
            const resp = await context.request.get(url, { timeout: 30000 });
            const headers = resp.headers();
            const security = {
                url,
                status: resp.status(),
                protocol: url.startsWith('https:') ? 'https' : 'http',
                headers: headers
            };
            fs.writeFileSync(path.join(ARTIFACT_DIR, 'security.json'), JSON.stringify(security, null, 2));
            console.log('Saved security info');
        } catch (e) {
            console.warn('Security check failed:', e.message);
        }

        console.log('Manual run finished; artifacts in', ARTIFACT_DIR);
    } catch (err) {
        console.error('Manual runner error:', err);
        process.exitCode = 2;
    } finally {
        await browser.close();
    }
})();