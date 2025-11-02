import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly navMenu: Locator;
    readonly categoryMenu: Locator;
    readonly bannerImages: Locator;
    readonly filterOptions: Locator;
    readonly productCards: Locator;
    readonly headerComponents: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.getByPlaceholder('Search for Products, Brands and More');
        this.navMenu = page.getByRole('navigation');
        this.categoryMenu = page.locator('[aria-label="Categories"]');
        this.bannerImages = page.locator('[data-testid="banner-image"]');
        this.filterOptions = page.locator('[data-testid="filters"]');
        this.productCards = page.locator('[data-testid="product-card"]');
        this.headerComponents = page.locator('header');
    }

    async goto() {
        // Navigate with longer timeout and wait for network idle
        await this.page.goto('https://www.flipkart.com', {
            waitUntil: 'domcontentloaded',
            timeout: 45000
        });
        
        // Handle login popup if it appears
        try {
            const loginPopup = this.page.locator('._2QfC02');
            await loginPopup.waitFor({ state: 'visible', timeout: 5000 });
            const closeButton = this.page.locator('button._2KpZ6l._2doB4z');
            if (await closeButton.isVisible()) {
                await closeButton.click();
                await closeButton.waitFor({ state: 'hidden', timeout: 5000 });
            }
        } catch (error) {
            // Popup might not appear, which is fine
            console.log('Login popup not found or already closed');
        }
        
        // Wait for critical element(s) to be visible (avoid waiting for networkidle)
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.searchBox).toBeVisible({ timeout: 20000 });
    }

    async searchProduct(term: string) {
        await this.searchBox.fill(term);
        await this.searchBox.press('Enter');
    }

    async clickCategory(categoryName: string) {
        await this.categoryMenu.getByText(categoryName).click();
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
        await expect(this.searchBox).toBeVisible();
    }

    async checkMenuVisibility() {
        await expect(this.navMenu).toBeVisible();
    }

    async checkHeaderComponents() {
        await expect(this.headerComponents).toBeVisible();
    }

    async getPagePerformanceMetrics() {
        const metrics = await this.page.evaluate(() => {
            const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
            return {
                loadTime: navigation.loadEventEnd,
                domContentLoaded: navigation.domContentLoadedEventEnd,
                firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
                firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0
            };
        });
        return metrics;
    }
}