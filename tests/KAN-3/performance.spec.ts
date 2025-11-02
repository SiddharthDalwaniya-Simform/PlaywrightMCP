import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Flipkart Home Page Performance Tests', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
    });

    test('TC-PERF-001: Page Load Time', async ({ page }) => {
        const startTime = Date.now();
        await homePage.goto();
        const loadTime = Date.now() - startTime;
        
        // Expected load time should be less than 5 seconds
        expect(loadTime).toBeLessThan(5000);
    });

    test('TC-PERF-002: Lighthouse Performance Score', async ({ page }) => {
        await homePage.goto();
        const metrics = await homePage.getPagePerformanceMetrics();
        
        // First Contentful Paint should be under 2 seconds
        expect(metrics.firstContentfulPaint).toBeLessThan(2000);
        
        // DOM Content Loaded should be under 3 seconds
        expect(metrics.domContentLoaded).toBeLessThan(3000);
    });

    test('TC-PERF-003: API Response Time', async ({ page }) => {
        const [response] = await Promise.all([
            page.waitForResponse(response => 
                response.url().includes('api') && 
                response.status() === 200
            ),
            homePage.goto()
        ]);
        
        // API response time should be less than 1 second
        expect(response.timing().responseEnd - response.timing().requestStart).toBeLessThan(1000);
    });
});