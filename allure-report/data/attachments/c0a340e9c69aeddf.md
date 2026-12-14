# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shipping-address-validation.spec.ts >> Checkout Process >> @master Shipping Address Validation
- Location: tests\shipping-address-validation.spec.ts:10:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: '* First Name' })

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - list [ref=f1e6]:
        - listitem [ref=f1e7]:
          - link "$ Currency " [ref=f1e10] [cursor=pointer]:
            - /url: "#"
            - strong [ref=f1e11]: $
            - text: Currency
            - generic [ref=f1e12]: 
        - listitem
      - list [ref=f1e14]:
        - listitem [ref=f1e15]:
          - link " 123456789" [ref=f1e16] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
            - generic [ref=f1e17]: 
            - text: "123456789"
        - listitem [ref=f1e18]:
          - link " My Account " [ref=f1e20] [cursor=pointer]:
            - /url: "#"
            - generic [ref=f1e21]: 
            - text: My Account
            - generic [ref=f1e22]: 
        - listitem [ref=f1e23]:
          - link " Wish List (0)" [ref=f1e24] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb
            - generic [ref=f1e25]: 
            - text: Wish List (0)
        - listitem [ref=f1e26]:
          - link " Shopping Cart" [ref=f1e27] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
            - generic [ref=f1e28]: 
            - text: Shopping Cart
        - listitem [ref=f1e29]:
          - link " Checkout" [ref=f1e30] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
            - generic [ref=f1e31]: 
            - text: Checkout
  - banner [ref=f1e32]:
    - generic [ref=f1e34]:
      - link [ref=f1e37] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f1e38]
      - generic [ref=f1e40]:
        - textbox "Search" [ref=f1e41]
        - button "" [ref=f1e42] [cursor=pointer]
      - generic [ref=f1e45]:
        - button " 1 item(s) - $123.20" [ref=f1e46] [cursor=pointer]:
          - generic [ref=f1e47]: 
          - text: 1 item(s) - $123.20
        - text:   
  - main [ref=f1e48]:
    - navigation [ref=f1e50]:
      - text: 
      - list [ref=f1e52]:
        - listitem [ref=f1e53]:
          - link "Desktops" [ref=f1e54] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f1e55]:
          - link "Laptops & Notebooks" [ref=f1e56] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f1e57]:
          - link "Components" [ref=f1e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f1e59]:
          - link "Tablets" [ref=f1e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f1e61]:
          - link "Software" [ref=f1e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f1e63]:
          - link "Phones & PDAs" [ref=f1e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f1e65]:
          - link "Cameras" [ref=f1e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f1e67]:
          - link "MP3 Players" [ref=f1e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f1e69]:
      - list [ref=f1e70]:
        - listitem [ref=f1e71]:
          - link "" [ref=f1e72] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f1e74]:
          - link "Shopping Cart" [ref=f1e75] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
      - generic [ref=f1e78]:
        - heading "Shopping Cart (10.00kg)" [level=1] [ref=f1e79]
        - table [ref=f1e81]:
          - rowgroup [ref=f1e82]:
            - row [ref=f1e83]:
              - columnheader "Image" [ref=f1e84]
              - columnheader "Product" [ref=f1e85]
              - columnheader "Quantity" [ref=f1e86]
              - columnheader "Unit Price" [ref=f1e87]
              - columnheader "Total" [ref=f1e88]
          - rowgroup [ref=f1e89]:
            - row [ref=f1e90]:
              - cell [ref=f1e91]:
                - link [ref=f1e92] [cursor=pointer]:
                  - /url: index.php?route=product/product&language=en-gb&product_id=40
                  - img "iPhone" [ref=f1e93]
              - cell [ref=f1e94]:
                - link "iPhone" [ref=f1e95] [cursor=pointer]:
                  - /url: index.php?route=product/product&language=en-gb&product_id=40
                - list [ref=f1e96]:
                  - listitem [ref=f1e97]: "- Model: product 11"
              - cell [ref=f1e98]:
                - generic [ref=f1e100]:
                  - textbox [ref=f1e101]: "1"
                  - button "" [ref=f1e102] [cursor=pointer]
                  - link "" [ref=f1e104] [cursor=pointer]:
                    - /url: index.php?route=checkout/cart.remove&language=en-gb&key=27402
              - cell "$123.20" [ref=f1e106]
              - cell "$123.20" [ref=f1e107]
          - rowgroup [ref=f1e108]:
            - row [ref=f1e109]:
              - cell [ref=f1e110]:
                - strong [ref=f1e111]: Sub-Total
              - cell "$101.00" [ref=f1e112]
            - row [ref=f1e113]:
              - cell [ref=f1e114]:
                - strong [ref=f1e115]: Eco Tax (-2.00)
              - cell "$2.00" [ref=f1e116]
            - row [ref=f1e117]:
              - cell [ref=f1e118]:
                - strong [ref=f1e119]: VAT (20%)
              - cell "$20.20" [ref=f1e120]
            - row [ref=f1e121]:
              - cell [ref=f1e122]:
                - strong [ref=f1e123]: Total
              - cell "$123.20" [ref=f1e124]
        - heading "What would you like to do next?" [level=2] [ref=f1e125]
        - paragraph [ref=f1e126]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
        - generic [ref=f1e127]:
          - generic [ref=f1e128]:
            - heading [level=2] [ref=f1e129]:
              - button "Estimate Shipping & Taxes" [ref=f1e130] [cursor=pointer]
            - text: "* * *"
          - heading [level=2] [ref=f1e132]:
            - button "Use Coupon Code" [ref=f1e133] [cursor=pointer]
        - generic [ref=f1e134]:
          - link "Continue Shopping" [ref=f1e136] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
          - link "Checkout" [ref=f1e138] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - contentinfo [ref=f1e139]:
    - generic [ref=f1e140]:
      - generic [ref=f1e141]:
        - generic [ref=f1e142]:
          - heading "Information" [level=5] [ref=f1e143]
          - list [ref=f1e144]:
            - listitem [ref=f1e145]:
              - link "Terms & Conditions" [ref=f1e146] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f1e147]:
              - link "Delivery Information" [ref=f1e148] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f1e149]:
              - link "About Us" [ref=f1e150] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f1e151]:
              - link "Privacy Policy" [ref=f1e152] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f1e153]:
          - heading "Customer Service" [level=5] [ref=f1e154]
          - list [ref=f1e155]:
            - listitem [ref=f1e156]:
              - link "Contact Us" [ref=f1e157] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f1e158]:
              - link "Returns" [ref=f1e159] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f1e160]:
              - link "Site Map" [ref=f1e161] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f1e162]:
          - heading "Extras" [level=5] [ref=f1e163]
          - list [ref=f1e164]:
            - listitem [ref=f1e165]:
              - link "Brands" [ref=f1e166] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f1e167]:
              - link "Affiliate" [ref=f1e168] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f1e169]:
              - link "Specials" [ref=f1e170] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb
        - generic [ref=f1e171]:
          - heading "My Account" [level=5] [ref=f1e172]
          - list [ref=f1e173]:
            - listitem [ref=f1e174]:
              - link "My Account" [ref=f1e175] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb
            - listitem [ref=f1e176]:
              - link "Order History" [ref=f1e177] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb
            - listitem [ref=f1e178]:
              - link "Wish List" [ref=f1e179] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f1e180]:
              - link "Newsletter" [ref=f1e181] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb
      - separator [ref=f1e182]
      - paragraph [ref=f1e183]:
        - text: Powered By
        - link "OpenCart" [ref=f1e184] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | 
  2  | // @ts-check
  3  | // spec: test-plans/cloudberry-store-test-plan.md
  4  | // seed: tests/seed.spec.ts
  5  | 
  6  | import { test, expect } from '@playwright/test';
  7  | import { countReset } from 'node:console';
  8  | 
  9  | test.describe('Checkout Process', () => {
  10 |   test('@master Shipping Address Validation', async ({ page }) => {
  11 |     // Navigate to MacBook product to add to cart for checkout test
  12 |      await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  13 | 
  14 |     // Click Add to Cart button
  15 |     await page.getByRole('button', { name: 'Add to Cart' }).click();
  16 | 
  17 |             // Navigate to checkout page
  18 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  19 | 
  20 |     // Wait for page to fully load
  21 |     await page.waitForLoadState('networkidle');
  22 | 
  23 |            // Fill only the required personal details
> 24 |            await page.getByRole('textbox',{name:'* First Name'}).fill('Test')
     |                                                                  ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  25 |            await page.getByRole('textbox',{name:'* Last Name'}).fill('User')
  26 |            await page.getByRole('textbox',{name:'* E-Mail'}).fill('test@example.com')
  27 | 
  28 | 
  29 |     // Check that required address fields are present but empty
  30 |     const address1Field= page.getByRole('textbox',{name:'* Address 1'});
  31 |     const cityField= page.getByRole('textbox',{name:'* City'})
  32 |     const postCodeField= page.getByRole('textbox',{name:'* Post Code'})
  33 |     const countrySelect=  page.locator('select[id="input-shipping-country"]').first();
  34 | 
  35 | 
  36 |     // Verify fields are visible and empty
  37 |     await expect(address1Field).toBeVisible();
  38 |     await expect(address1Field).toHaveValue('')
  39 | 
  40 |     await expect(cityField).toBeVisible();
  41 |     await expect(cityField).toHaveValue('')
  42 | 
  43 |     await expect(countrySelect).toBeVisible();
  44 | 
  45 |     await expect(postCodeField).toBeVisible();
  46 |     await expect(postCodeField).toHaveValue('')
  47 | 
  48 |       // Check Privacy Policy checkbox
  49 |       const privacyCheckbox= page.getByRole('checkbox',{name:'I have read and agree to the Privacy Policy'})
  50 |       await privacyCheckbox.click();
  51 | 
  52 | 
  53 |     // Fill password to avoid validation errors for it
  54 |     const passwordField= page.locator('input[type="password"]').first();
  55 |     await passwordField.fill('TestPass123')
  56 | 
  57 |     // Try to continue with incomplete address
  58 |     const continueButton= page.getByRole('button',{name:'Continue'}).first();
  59 |     
  60 |     // The browser should prevent form submission if fields are required
  61 |     // Now fill in the required address fields
  62 |     await address1Field.fill('789 Cherry Lane')
  63 |     await cityField.fill('Birmingham')
  64 |     await postCodeField.fill('B1 1AA')
  65 |     
  66 |     // Select country (United Kingdom has ID 222)
  67 |     await countrySelect.selectOption('222')
  68 |     
  69 |     // Wait for region dropdown to be populated
  70 |     await page.waitForTimeout(1000)
  71 | 
  72 |     // Select region (West Midlands has ID 3545)
  73 |     const regionSelect = page.locator('select[name*="zone_id"]').first();
  74 |     await regionSelect.selectOption('3545');
  75 | 
  76 |     // Verify all required fields now have values
  77 |     await expect(address1Field).toHaveValue('789 Cherry Lane')
  78 |     await expect(cityField).toHaveValue('Birmingham')
  79 |     await expect(postCodeField).toHaveValue('B1 1AA')
  80 | 
  81 |     // Continue button should now be enabled if all fields are filled
  82 |     await expect(continueButton).toBeEnabled();
  83 | 
  84 |   })
  85 | })
  86 | 
```