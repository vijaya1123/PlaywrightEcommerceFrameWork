import { test, expect } from '@playwright/test'

test.describe('Checkout Process', () => {
    test('@New @UI @master News letter subscription', async ({ page }) => {

        // Navigate to MacBook product to add to cart for checkout test
        await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')


        // Click Add to Cart button
        await page.getByRole('button', { name: 'Add to Cart' }).click();

        // Verify success message appears
        await expect(page.getByText(/Success: You have added/)).toBeVisible();

        // Verify cart contains product
        const cartbutton = await page.getByRole('button').filter({ hasText: /item/ })
        await expect(cartbutton).toBeVisible();


        // Navigate to checkout page
        await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')

        // Verify we are on checkout page
        await expect(page.getByRole('heading', { name: 'Checkout', level: 1 })).toBeVisible();

        // Wait for page to fully load
        await page.waitForLoadState('networkidle');

        const newsletterCheckbox = await page.getByRole('checkbox', { name: 'I wish to subscribe to the Your Store newsletter.' })
        await expect(newsletterCheckbox).toBeVisible();

        // Verify newsletter checkbox is unchecked by default
        await expect(newsletterCheckbox).not.toBeChecked();

        // Check the newsletter subscription checkbox
        await newsletterCheckbox.click();

        // Verify newsletter checkbox is now checked
        await expect(newsletterCheckbox).toBeChecked();

        // Uncheck the newsletter subscription checkbox
        await newsletterCheckbox.click();

        // Verify newsletter checkbox is unchecked again
        await expect(newsletterCheckbox).not.toBeChecked();

        // Check it again for final state
        await newsletterCheckbox.click();
        await expect(newsletterCheckbox).toBeChecked();

        // Verify newsletter checkbox can be toggled multiple times
        await newsletterCheckbox.click();
        await expect(newsletterCheckbox).not.toBeChecked();

        await newsletterCheckbox.click();
        await expect(newsletterCheckbox).toBeChecked();


    })
})