import { test, expect } from '@playwright/test'

test.describe('Checkout Process', () => {
    test("@New @UI @master  Order Comments Test Case", async ({ page }) => {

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

        // Wait for page to fully load
        await page.waitForLoadState('networkidle');

     
         // Verify comments section is visible on the checkout page
    const commentField = page.locator('textarea[name="comment"]');
    await expect(commentField).toBeVisible();


        // Verify comments Label section is visible on the checkout page
        const commentLabel = page.getByText('Add Comments About Your Order')
        await expect(commentLabel).toBeVisible();

        // Enter comments about the order
        const commentval = "this is for Testing"
        commentField.fill(commentval)

        // Verify the comments are captured in the field
        await expect(commentField).toHaveValue(commentval);

        //clear the comment field
        await commentField.clear();
        await expect(commentField).toHaveValue('')

        //Type another comment
        const anothercomment = "this is sec comment"
        await commentField.fill(anothercomment)
        await expect(commentField).toHaveValue(anothercomment)

        // Test that comments can be left empty (optional field)
        await commentField.clear();
        await expect(commentField).toHaveValue('')

        // Verify that the comments field does not have a required attribute (it's optional)
        const hasreq = await commentField.getAttribute('required')
        expect(hasreq).toBeNull();

        // Fill comments one more time for final state
        await commentField.fill('Please deliver after 5 PM on weekdays.');
        await expect(commentField).toHaveValue('Please deliver after 5 PM on weekdays.');

        // Verify field is still editable after multiple interactions
        await commentField.clear();
        await expect(commentField).toHaveValue('');

        const finalComment = 'Special handling required - fragile items inside.';
        await commentField.fill(finalComment);
        await expect(commentField).toHaveValue(finalComment);
        //Windows/Linux: Shift + Alt + F





    })
})