# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shipping-address-validation.spec.ts >> Checkout Process >> @master Shipping Address Validation
- Location: tests\shipping-address-validation.spec.ts:10:3

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
Call log:
  - navigating to "https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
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
> 12 |      await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
     |                 ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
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
  24 |            await page.getByRole('textbox',{name:'* First Name'}).fill('Test')
  25 |            await page.getByRole('textbox',{name:'* Last Name'}).fill('User')
  26 |            await page.getByRole('textbox',{name:'* E-Mail'}).fill('test@example.com')
  27 | 
  28 | 
  29 |     // Check that required address fields are present but empty
  30 |     const address1Field= page.getByRole('textbox',{name:'* Address 1'});
  31 |     const cityField= page.getByRole('textbox',{name:'* City'})
  32 |     const postCodeField= page.getByRole('textbox',{name:'* Post Code'})
  33 |     const countrySelect= page.locator('select[name*="country_id"]').first();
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
  44 |     await expect(countrySelect).toHaveValue('')
  45 | 
  46 |     await expect(postCodeField).toBeVisible();
  47 |     await expect(postCodeField).toHaveValue('')
  48 | 
  49 |       // Check Privacy Policy checkbox
  50 |       const privacyCheckbox= page.getByRole('checkbox',{name:'I have read and agree to the Privacy Policy'})
  51 |       await privacyCheckbox.click();
  52 | 
  53 | 
  54 |     // Fill password to avoid validation errors for it
  55 |     const passwordField= page.locator('input[type="password"]').first();
  56 |     await passwordField.fill('TestPass123')
  57 | 
  58 |     // Try to continue with incomplete address
  59 |     const continueButton= page.getByRole('button',{name:'Continue'}).first();
  60 |     
  61 |     // The browser should prevent form submission if fields are required
  62 |     // Now fill in the required address fields
  63 |     await address1Field.fill('789 Cherry Lane')
  64 |     await cityField.fill('Birmingham')
  65 |     await postCodeField.fill('B1 1AA')
  66 |     
  67 |     // Select country (United Kingdom has ID 222)
  68 |     await countrySelect.selectOption('222')
  69 |     
  70 |     // Wait for region dropdown to be populated
  71 |     await page.waitForTimeout(1000)
  72 | 
  73 |     // Select region (West Midlands has ID 3545)
  74 |     const regionSelect = page.locator('select[name*="zone_id"]').first();
  75 |     await regionSelect.selectOption('3545');
  76 | 
  77 |     // Verify all required fields now have values
  78 |     await expect(address1Field).toHaveValue('789 Cherry Lane')
  79 |     await expect(cityField).toHaveValue('Birmingham')
  80 |     await expect(postCodeField).toHaveValue('B1 1AA')
  81 | 
  82 |     // Continue button should now be enabled if all fields are filled
  83 |     await expect(continueButton).toBeEnabled();
  84 | 
  85 |   })
  86 | })
  87 | 
```