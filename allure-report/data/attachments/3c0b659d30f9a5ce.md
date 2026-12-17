# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: payment-method-selection.spec.ts >> Checkout Process >> @Pay @master Payment Method Selection
- Location: tests\payment-method-selection.spec.ts:5:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Payment Method').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('text=Payment Method').first() with timeout 5000ms
  - waiting for locator('text=Payment Method').first()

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
  - button " 1 item(s) - $123.20"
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
  - heading "Shopping Cart (10.00kg)" [level=1]
  - table:
    - rowgroup:
      - row "Image Product Quantity Unit Price Total":
        - columnheader "Image"
        - columnheader "Product"
        - columnheader "Quantity"
        - columnheader "Unit Price"
        - columnheader "Total"
    - rowgroup:
      - 'row "iPhone iPhone - Model: product 11 1   $123.20 $123.20"':
        - cell "iPhone":
          - link "iPhone":
            - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
            - img "iPhone"
        - 'cell "iPhone - Model: product 11"':
          - link "iPhone":
            - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
          - list:
            - listitem: "- Model: product 11"
        - cell "1  ":
          - textbox: "1"
          - button ""
          - link "":
            - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart.remove&language=en-gb&key=27520
        - cell "$123.20"
        - cell "$123.20"
    - rowgroup:
      - row "Sub-Total $101.00":
        - cell "Sub-Total":
          - strong: Sub-Total
        - cell "$101.00"
      - row "Eco Tax (-2.00) $2.00":
        - cell "Eco Tax (-2.00)":
          - strong: Eco Tax (-2.00)
        - cell "$2.00"
      - row "VAT (20%) $20.20":
        - cell "VAT (20%)":
          - strong: VAT (20%)
        - cell "$20.20"
      - row "Total $123.20":
        - cell "Total":
          - strong: Total
        - cell "$123.20"
  - heading "What would you like to do next?" [level=2]
  - paragraph: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
  - heading "Estimate Shipping & Taxes" [level=2]:
    - button "Estimate Shipping & Taxes"
  - heading "Use Coupon Code" [level=2]:
    - button "Use Coupon Code"
  - link "Continue Shopping":
    - /url: https://www.cloudberrystore.services/index.php?route=common/home&language=en-gb
  - link "Checkout":
    - /url: https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb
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
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test.describe('Checkout Process', () => {
  5  |   test('@Pay @master Payment Method Selection', async ({ page }) => {
  6  |     // Navigate to MacBook product to add to cart for checkout test
  7  | 
  8  |     await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  9  | 
  10 |     // Click Add to Cart button
  11 |     await page.getByRole('button', { name: 'Add to Cart' }).click();
  12 | 
  13 |     // Navigate to checkout page
  14 |     await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  15 | 
  16 | 
  17 |     // Wait for form to load and give page time to settle
  18 |     await page.waitForLoadState('networkidle');
  19 | 
  20 |     // Verify we are on the checkout page
  21 |     await expect(page.locator('h1')).toBeVisible();
  22 | 
  23 | 
  24 |     // Verify Payment Method section is visible - it should contain the label
  25 |     await page.waitForTimeout(500); // Extra wait for dynamic rendering
  26 |     const paymentSection = page.locator('text=Payment Method').first();
> 27 |     await expect(paymentSection).toBeVisible();
     |                                  ^ Error: expect(locator).toBeVisible() failed
  28 | 
  29 |     // Verify payment method field is present
  30 |     const paymentField = page.getByRole('textbox', { name: 'Choose payment method...' });
  31 |     await expect(paymentField).toBeVisible();
  32 | 
  33 | 
  34 |     // Click on the payment method field
  35 |     await paymentField.click();
  36 | 
  37 |     // Verify the field is focused after clicking
  38 |     // The field may or may not accept direct text input depending on implementation
  39 |     // Test if it's an input field or a special field
  40 |     const isEditable = await paymentField.isEditable();
  41 | 
  42 |     if (isEditable) {
  43 |       await paymentField.fill('Test Payment')
  44 |       await expect(paymentField).toHaveValue('Test Payment')
  45 |       await paymentField.clear();
  46 |     }
  47 | 
  48 | 
  49 |   })
  50 | })
```