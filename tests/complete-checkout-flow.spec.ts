import { test, expect } from '@playwright/test'
import { pseudoRandomBytes } from 'node:crypto';

test.describe('Checkout Process', () => {
    test('@New @UI @master complete Checkout Flow', async ({ page }) => {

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


        // Step 1: Complete Personal Details
        await page.getByRole('textbox', { name: '* First Name' }).fill('James')
        await page.getByRole('textbox', { name: '* Last Name' }).fill('Williams')
        await page.getByRole('textbox', { name: '* E-Mail' }).fill('test@test.com')

        await page.getByRole('textbox', { name: '* Address 1' }).fill('Wall Street')

        const address2Field = await page.getByRole('textbox', { name: 'Address 2' })
        if (await address2Field.isVisible()) {
            await address2Field.fill('Suite 200')

        }

        await page.getByRole('textbox', { name: '* City' }).fill('Texas')
        await page.getByRole('textbox', { name: '* Post Code' }).fill('110345')

        // Select country (United Kingdom has ID 222)
        const countryselect = await page.locator('select[id="input-shipping-country"]').first();
        await countryselect.selectOption('222')

        //Conwy
        const regionselect = await page.locator('select[id="input-shipping-zone"]').first();
        await regionselect.selectOption('3531')

        await page.getByRole('textbox', { name: '* Password' }).fill('SecurePassword2024!')

        // Step 4: Handle Newsletter Subscription (optional)
        const newslettercheckbox = await page.getByRole('checkbox', { name: 'I wish to subscribe to the Your Store newsletter.' })
        if (await newslettercheckbox.isVisible()) {
            await newslettercheckbox.click();
            await expect(newslettercheckbox).toBeChecked();
        }
        // Step 6: Accept Privacy Policy (required)
        const privacycheckbox = await page.getByRole('checkbox', { name: 'I have read and agree to the Privacy Policy' })
        await privacycheckbox.click();
        await expect(privacycheckbox).toBeChecked();

        await expect(page.getByRole('table')).toBeVisible();
        await expect(page.getByRole('link', { name: 'iPhone' })).toBeVisible();

        // Verify pricing is displayed
        await expect(page.getByRole('table').getByText('$123.20').first()).toBeVisible();
        await expect(page.getByRole('table').getByText('Sub-Total')).toBeVisible();


        // Step 7: Verify Continue button is enabled
        const constbutton = await page.getByRole('button', { name: 'Continue' })
        await expect(constbutton).toBeEnabled();

        // Verify all required fields are filled with correct values
        await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('James')
        await expect(page.getByRole('textbox', { name: '* Last Name' })).toHaveValue('Williams')
        await expect(page.getByRole('textbox', { name: '* E-Mail' })).toHaveValue('test@test.com')
        await expect(page.getByRole('textbox', { name: '* Address 1' })).toHaveValue('Wall Street')
        await expect(page.getByRole('textbox', { name: '* City' })).toHaveValue('Texas')
        await expect(page.getByRole('textbox', { name: '* Post Code' })).toHaveValue('110345')

    })
})