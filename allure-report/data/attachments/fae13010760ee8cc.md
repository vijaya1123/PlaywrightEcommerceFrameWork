# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: guest-checkout.spec.ts >> Checkout Process >> @master Guest Checkout
- Location: tests\guest-checkout.spec.ts:5:3

# Error details

```
Error: expect(locator).toBeChecked() failed

Locator: getByRole('radio', { name: 'Register Account' })
Expected: checked
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeChecked" getByRole('radio', { name: 'Register Account' }) with timeout 5000ms
  - waiting for getByRole('radio', { name: 'Register Account' })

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
  - button " 1 item(s) - $602.00"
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
  - heading "Shopping Cart (0.00kg)" [level=1]
  - table:
    - rowgroup:
      - row "Image Product Quantity Unit Price Total":
        - columnheader "Image"
        - columnheader "Product"
        - columnheader "Quantity"
        - columnheader "Unit Price"
        - columnheader "Total"
    - rowgroup:
      - 'row "MacBook MacBook - Model: Product 16 - Reward Points: 600 1   $602.00 $602.00"':
        - cell "MacBook":
          - link "MacBook":
            - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43
            - img "MacBook"
        - 'cell "MacBook - Model: Product 16 - Reward Points: 600"':
          - link "MacBook":
            - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43
          - list:
            - listitem: "- Model: Product 16"
            - listitem: "- Reward Points: 600"
        - cell "1  ":
          - textbox: "1"
          - button ""
          - link "":
            - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart.remove&language=en-gb&key=27400
        - cell "$602.00"
        - cell "$602.00"
    - rowgroup:
      - row "Sub-Total $500.00":
        - cell "Sub-Total":
          - strong: Sub-Total
        - cell "$500.00"
      - row "Eco Tax (-2.00) $2.00":
        - cell "Eco Tax (-2.00)":
          - strong: Eco Tax (-2.00)
        - cell "$2.00"
      - row "VAT (20%) $100.00":
        - cell "VAT (20%)":
          - strong: VAT (20%)
        - cell "$100.00"
      - row "Total $602.00":
        - cell "Total":
          - strong: Total
        - cell "$602.00"
  - heading "What would you like to do next?" [level=2]
  - paragraph: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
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
  5  |   test('@master Guest Checkout', async ({ page }) => {
  6  |     // Navigate to MacBook product to add to cart for checkout test
  7  |     await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
  8  | 
  9  |     // Click Add to Cart button
  10 |     await page.getByRole('button', { name: 'Add to Cart' }).click();
  11 | 
  12 |     // Navigate to checkout page
  13 |     await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
  14 | 
  15 |     // Wait for page to fully load
  16 |     await page.waitForLoadState('networkidle');
  17 | 
  18 | 
  19 |     // Verify Register Account is selected by default
  20 |     const registerRadio = page.getByRole('radio', { name: 'Register Account' });
> 21 |     await expect(registerRadio).toBeChecked();
     |                                 ^ Error: expect(locator).toBeChecked() failed
  22 | 
  23 | 
  24 |     // Select Guest Checkout option
  25 |     const guestCheckoutRadio = page.getByRole('radio', { name: 'Guest Checkout' });
  26 |     await guestCheckoutRadio.click();
  27 | 
  28 |     // Verify Guest Checkout is now selected
  29 |     await expect(guestCheckoutRadio).toBeChecked();
  30 | 
  31 |     // Verify Register Account is no longer selected
  32 |     await expect(registerRadio).not.toBeChecked();
  33 | 
  34 |     // Fill personal details
  35 |     await page.getByRole('textbox', { name: '* First Name' }).fill('Emma');
  36 |     await page.getByRole('textbox', { name: '* Last Name' }).fill('Davis');
  37 |     await page.getByRole('textbox', { name: '* E-Mail' }).fill('emma.davis@example.com');
  38 | 
  39 |     // Fill shipping address
  40 |     await page.getByRole('textbox', { name: '* Address 1' }).fill('500 Boulevard Road');
  41 |     await page.getByRole('textbox', { name: '* City' }).fill('Bristol');
  42 |     await page.getByRole('textbox', { name: '* Post Code' }).fill('BS1 3AA');
  43 | 
  44 |     await page.getByRole('textbox', {name:'* First Name'}).fill('Emma')
  45 |     await page.getByRole('textbox', {name:'* City'}).fill('Bristol')
  46 |     await page.getByRole('textbox', {name:'* E-Mail'}).fill('emma.davis@example.com')
  47 |     await page.getByRole('textbox', {name:'* Address 1'}).fill('500 Boulevard Road')
  48 |     await page.getByRole('textbox', {name:'* City'}).fill('Bristol')
  49 | 
  50 |     // Select country first
  51 |     const countrySelect = page.locator('select[name*="country_id"]').first();
  52 |     await countrySelect.selectOption('United Kingdom');
  53 |    // await page.getByLabel('Country').selectOption({ label: 'United Kingdom' });
  54 |     
  55 |     // Wait for region dropdown to be populated
  56 |     await page.waitForTimeout(1000);
  57 |     
  58 |     // Select region
  59 |     const regionSelect = page.locator('select[name*="zone_id"]').first();
  60 |     await regionSelect.selectOption('Bristol');
  61 |        // await page.getByLabel('Country').selectOption({ label: 'Bristol' });
  62 |     
  63 | 
  64 |     // Verify all required fields are filled correctly
  65 |     await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('Emma');
  66 |     await expect(page.getByRole('textbox', { name: '* Last Name' })).toHaveValue('Davis');
  67 |     await expect(page.getByRole('textbox', { name: '* E-Mail' })).toHaveValue('emma.davis@example.com');
  68 |     await expect(page.getByRole('textbox', { name: '* Address 1' })).toHaveValue('500 Boulevard Road');
  69 |     await expect(page.getByRole('textbox', { name: '* City' })).toHaveValue('Bristol');
  70 |     await expect(page.getByRole('textbox', { name: '* Post Code' })).toHaveValue('BS1 3AA');
  71 | 
  72 |     
  73 |     // Verify country is selected (United Kingdom has ID 222)
  74 |     await expect(countrySelect).toHaveValue('222');
  75 |     
  76 |     // Verify region is selected (Bristol has ID 3522)
  77 |     await expect(regionSelect).toHaveValue('3522');
  78 | 
  79 |     // Verify Continue button is enabled
  80 |     const continueButton = page.getByRole('button', { name: 'Continue' }).first();
  81 |     await expect(continueButton).toBeVisible();
  82 |     await expect(continueButton).toBeEnabled();
  83 | 
  84 |   
  85 |     // Verify still in Guest Checkout mode
  86 |     await expect(guestCheckoutRadio).toBeChecked();
  87 | 
  88 |   });
  89 | });
  90 | 
```