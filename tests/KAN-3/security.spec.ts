import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Flipkart Home Page Security Tests', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
    });

    test('TC-SEC-001: HTTPS/SSL Verification', async ({ page }) => {
        await homePage.goto();
        
        // Verify HTTPS protocol
        expect(page.url()).toMatch(/^https:\/\//);

        // Check security headers
        const response = await page.request.get(page.url());
        const headers = response.headers();
        
        // Check for essential security headers
        expect(headers['strict-transport-security']).toBeDefined();
        expect(headers['x-content-type-options']).toBe('nosniff');
        expect(headers['x-frame-options']).toBeDefined();
    });

    test('TC-SEC-002: Input Validation', async ({ page }) => {
        await homePage.goto();
        
        // Test XSS prevention
        const scriptContent = '<script>alert("XSS")</script>';
        await homePage.searchProduct(scriptContent);
        
        // Verify the script tag is encoded/escaped
        const searchBoxContent = await homePage.searchBox.inputValue();
        expect(searchBoxContent).not.toContain('<script>');
        
        // Test SQL Injection prevention
        const sqlInjection = "' OR '1'='1";
        await homePage.searchProduct(sqlInjection);
        
        // Verify no error pages or unexpected behaviors
        await expect(page).not.toHaveTitle(/error/i);
        await expect(page).not.toHaveTitle(/404/);
    });
});