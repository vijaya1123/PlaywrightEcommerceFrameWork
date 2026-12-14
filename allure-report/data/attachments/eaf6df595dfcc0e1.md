# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order-comments.spec.ts >> Checkout Process >> @UI @master  Order Comments Test Case
- Location: tests\order-comments.spec.ts:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('textarea[name*="comment"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('textarea[name*="comment"]') with timeout 5000ms
  - waiting for locator('textarea[name*="comment"]')

```

```yaml
- navigation:
  - list:
    - listitem:
      - link "$ Currency ":
        - /url: "#"
        - strong: $
        - text: Currency 
    - listitem
  - list:
    - listitem:
      - link " 123456789":
        - /url: https://www.cloudberrystore.services/index.php?route=information/contact&language=en-gb
    - listitem:
      - link " My Account ":
        - /url: "#"
    - listitem:
      - link " Wish List (0)":
        - /url: https://www.cloudberrystore.services/index.php?route=account/wishlist&language=en-gb
    - listitem:
      - link " Shopping Cart":
        - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb
    - listitem:
      - link " Checkout":
        - /url: https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb
- banner:
  - link "Your Store":
    - /url: https://www.cloudberrystore.services/index.php?route=common/home&language=en-gb
    - img "Your Store"
  - textbox "Search"
  - button ""
  - button " 0 item(s) - $0.00"
- main:
  - navigation:
    - list:
      - listitem:
        - link "Desktops":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=20
      - listitem:
        - link "Laptops & Notebooks":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=18
      - listitem:
        - link "Components":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=25
      - listitem:
        - link "Tablets":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=57
      - listitem:
        - link "Software":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=17
      - listitem:
        - link "Phones & PDAs":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=24
      - listitem:
        - link "Cameras":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=33
      - listitem:
        - link "MP3 Players":
          - /url: https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=34
  - list:
    - listitem:
      - link "":
        - /url: https://www.cloudberrystore.services/index.php?route=common/home&language=en-gb
    - listitem:
      - link "Shopping Cart":
        - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb
  - heading "Shopping Cart" [level=1]
  - paragraph: Your shopping cart is empty!
  - link "Continue":
    - /url: https://www.cloudberrystore.services/index.php?route=common/home&language=en-gb
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "Terms & Conditions":
        - /url: https://www.cloudberrystore.services/index.php?route=information/information&language=en-gb&information_id=2
    - listitem:
      - link "Delivery Information":
        - /url: https://www.cloudberrystore.services/index.php?route=information/information&language=en-gb&information_id=4
    - listitem:
      - link "About Us":
        - /url: https://www.cloudberrystore.services/index.php?route=information/information&language=en-gb&information_id=1
    - listitem:
      - link "Privacy Policy":
        - /url: https://www.cloudberrystore.services/index.php?route=information/information&language=en-gb&information_id=3
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: https://www.cloudberrystore.services/index.php?route=information/contact&language=en-gb
    - listitem:
      - link "Returns":
        - /url: https://www.cloudberrystore.services/index.php?route=account/returns.add&language=en-gb
    - listitem:
      - link "Site Map":
        - /url: https://www.cloudberrystore.services/index.php?route=information/sitemap&language=en-gb
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: https://www.cloudberrystore.services/index.php?route=product/manufacturer&language=en-gb
    - listitem:
      - link "Affiliate":
        - /url: https://www.cloudberrystore.services/index.php?route=account/affiliate&language=en-gb
    - listitem:
      - link "Specials":
        - /url: https://www.cloudberrystore.services/index.php?route=product/special&language=en-gb
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: https://www.cloudberrystore.services/index.php?route=account/account&language=en-gb
    - listitem:
      - link "Order History":
        - /url: https://www.cloudberrystore.services/index.php?route=account/order&language=en-gb
    - listitem:
      - link "Wish List":
        - /url: https://www.cloudberrystore.services/index.php?route=account/wishlist&language=en-gb
    - listitem:
      - link "Newsletter":
        - /url: https://www.cloudberrystore.services/index.php?route=account/newsletter&language=en-gb
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
      - /url: https://www.opencart.com
    - text: Your Store © 2026
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('Checkout Process', () => {
  4  |     test("@UI @master  Order Comments Test Case", async ({ page }) => {
  5  | 
  6  |         // Navigate to MacBook product to add to cart for checkout test
  7  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  8  | 
  9  | 
  10 | 
  11 |         // Navigate to checkout page
  12 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  13 | 
  14 |         // Wait for page to fully load
  15 |         await page.waitForLoadState('networkidle');
  16 | 
  17 |      
  18 |          // Verify comments section is visible on the checkout page
  19 |     const commentsField = page.locator('textarea[name*="comment"]');
> 20 |     await expect(commentsField).toBeVisible();
     |                                 ^ Error: expect(locator).toBeVisible() failed
  21 | 
  22 | 
  23 |         // Verify comments Label section is visible on the checkout page
  24 |         const commentLabel = page.getByText('Add Comments About Your Order')
  25 |         await expect(commentLabel).toBeVisible();
  26 | 
  27 |         // Enter comments about the order
  28 |         const commentval = "this is for Testing"
  29 |         commentField.fill(commentval)
  30 | 
  31 |         // Verify the comments are captured in the field
  32 |         await expect(commentField).toHaveValue(commentval);
  33 | 
  34 |         //clear the comment field
  35 |         await commentField.clear();
  36 |         await expect(commentField).toHaveValue('')
  37 | 
  38 |         //Type another comment
  39 |         const anothercomment = "this is sec comment"
  40 |         await commentField.fill(anothercomment)
  41 |         await expect(commentField).toHaveValue(anothercomment)
  42 | 
  43 |         // Test that comments can be left empty (optional field)
  44 |         await commentField.clear();
  45 |         await expect(commentField).toHaveValue('')
  46 | 
  47 |         // Verify that the comments field does not have a required attribute (it's optional)
  48 |         const hasreq = await commentField.getAttribute('required')
  49 |         expect(hasreq).toBeNull();
  50 | 
  51 |         // Fill comments one more time for final state
  52 |         await commentField.fill('Please deliver after 5 PM on weekdays.');
  53 |         await expect(commentField).toHaveValue('Please deliver after 5 PM on weekdays.');
  54 | 
  55 |         // Verify field is still editable after multiple interactions
  56 |         await commentField.clear();
  57 |         await expect(commentField).toHaveValue('');
  58 | 
  59 |         const finalComment = 'Special handling required - fragile items inside.';
  60 |         await commentField.fill(finalComment);
  61 |         await expect(commentField).toHaveValue(finalComment);
  62 |         //Windows/Linux: Shift + Alt + F
  63 | 
  64 | 
  65 | 
  66 | 
  67 | 
  68 |     })
  69 | })
```