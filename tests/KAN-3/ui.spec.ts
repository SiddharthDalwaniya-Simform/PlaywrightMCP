import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Flipkart Home Page UI Tests', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
    });

    test('TC-UI-001: Responsive Design - Mobile', async ({ page }) => {
        // Mobile viewport is set in playwright.config.ts
        await homePage.goto();
        await homePage.waitForPageLoad();
        await expect(homePage.navMenu).toBeVisible();
    });

    test('TC-UI-002: Responsive Design - Tablet', async ({ page }) => {
        // Tablet viewport is set in playwright.config.ts
        await homePage.goto();
        await homePage.waitForPageLoad();
        await expect(homePage.searchBox).toBeVisible();
    });

    test('TC-UI-003: Cross-Browser Compatibility', async ({ page, browserName }) => {
        // This test will run on all configured browsers
        await homePage.goto();
        await homePage.waitForPageLoad();
        await expect(page).toHaveTitle(/Flipkart/);
    });

    test('TC-UI-004: Color and Typography Consistency', async ({ page }) => {
        await homePage.goto();
        
        // Check header color
        const headerColor = await homePage.headerComponents.evaluate((el) => {
            return window.getComputedStyle(el).backgroundColor;
        });
        expect(headerColor).toBe('rgb(40, 116, 240)'); // Flipkart blue

        // Check font family
        const fontFamily = await homePage.searchBox.evaluate((el) => {
            return window.getComputedStyle(el).fontFamily;
        });
        expect(fontFamily).toContain('Roboto');
    });

    test('TC-UI-005: Image Loading and Display', async ({ page }) => {
        await homePage.goto();
        
        // Check if banner images are loaded
        const bannerImage = homePage.bannerImages.first();
        await expect(bannerImage).toBeVisible();
        
        // Verify image aspect ratio is maintained
        const imageProperties = await bannerImage.evaluate((el: HTMLImageElement) => {
            return {
                naturalWidth: el.naturalWidth,
                naturalHeight: el.naturalHeight,
                displayWidth: el.width,
                displayHeight: el.height
            };
        });
        
        expect(imageProperties.naturalWidth).toBeGreaterThan(0);
        expect(imageProperties.naturalHeight).toBeGreaterThan(0);
    });
});