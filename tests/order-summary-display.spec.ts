import { test, expect } from '@playwright/test'
import { table } from 'node:console'
import { execPath } from 'node:process'

test.describe('Checkout Process', () => {
    test('@New @UI @master Order Summary Display Test Case', async ({ page }) => {


        // Navigate to MacBook product to add to cart for checkout test
        await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')


        // Click Add to Cart button
        await page.getByRole('button', { name: 'Add to Cart' }).click();

        // Verify success message appears
        await expect(page.getByText(/Success: You have added/)).toBeVisible();

        // Verify cart contains product
        const cartbutton = await page.getByRole('button').filter({ hasText: /item/ })
        await expect(cartbutton).toBeVisible();

        //const checkoutbutton= await page.getByRole('button').filter({hasText:'/Checkout'});
        //await expect(checkoutbutton).toBeVisible();

        // Navigate to checkout page
        await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')

        // Wait for page to fully load - be patient with parallel execution
        await page.waitForLoadState('networkidle');

        // Verify we are on checkout page
        await expect(page.getByRole('heading', { name: 'Checkout', level: 1 })).toBeVisible();

        // Verify order summary table is displayed
        const ordertable = page.getByRole('table')
        await expect(ordertable).toBeVisible();

        // Verify product details in order summary - MacBook should be visible
        // Use table context to find the specific MacBook link and use first() to disambiguate
        await expect(page.getByRole('table').getByRole('link', { name: 'iPhone' }).first()).toBeVisible();
        await expect(page.getByRole('table').locator('text=- Model: product 11')).toBeVisible();



        // Verify product price is displayed ($602.00)
        const price = page.getByRole('table').getByText('$123.20').first();
        await expect(price).toBeVisible();

        // Verify Sub-Total is displayed (in table context)
        await expect(page.getByRole('table').getByText('Sub-Total')).toBeVisible();

        // Verify Eco Tax is displayed (in table context)
        await expect(page.getByRole('table').getByText('Eco Tax (-2.00)')).toBeVisible();


        // Verify VAT (20%) is displayed (in table context)
        await expect(page.getByRole('table').getByText('VAT (20%)')).toBeVisible();

        // Verify Total is displayed (in table context - use first to avoid ambiguity)
        const total = await page.getByRole('table').getByText('Total').first();
        await expect(total).toBeVisible();

        // Verify quantity is shown as 1x
        const quantitylocator = page.getByRole('table').getByText('1x')
        await expect(quantitylocator).toBeVisible();



    })

})