import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

// Increase per-test timeout to reduce beforeEach flakiness
test.setTimeout(60000);

test.describe('Flipkart Home Page Functional Tests', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.goto();
    });

    test('TC-FU-001: Home Page Loading', async () => {
        await homePage.waitForPageLoad();
    });

    test('TC-FU-002: Navigation Menu Visibility', async () => {
        await homePage.checkMenuVisibility();
    });

    test('TC-FU-003: Search Functionality', async ({ page }) => {
        await homePage.searchProduct('laptop');
        await expect(page).toHaveURL(/.*laptop.*/);
    });

    test('TC-FU-004: Category Navigation', async () => {
        await homePage.clickCategory('Electronics');
        await expect(homePage.page).toHaveURL(/.*electronics.*/);
    });

    test('TC-FU-005: Product Banner Clicks', async ({ page }) => {
        await homePage.bannerImages.first().click();
        await expect(page).not.toHaveURL('https://www.flipkart.com/');
    });

    test('TC-FU-006: Header Components Interaction', async () => {
        await homePage.checkHeaderComponents();
    });

    test('TC-FU-007: Filter and Sort Options', async () => {
        await homePage.searchProduct('mobile');
        await expect(homePage.filterOptions).toBeVisible();
    });

    test('TC-FU-008: Product Quick View', async () => {
        await homePage.searchProduct('smartphone');
        await expect(homePage.productCards.first()).toBeVisible();
    });
});