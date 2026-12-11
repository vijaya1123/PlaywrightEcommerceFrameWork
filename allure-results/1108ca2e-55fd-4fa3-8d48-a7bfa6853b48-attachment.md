# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: privacy-policy-acceptance.spec.ts >> Checkout Process >> @UI @master Privacy Policy Acceptance
- Location: tests\privacy-policy-acceptance.spec.ts:4:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
Call log:
  - navigating to "https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test.describe('Checkout Process', ()=>{
  4  |     test('@UI @master Privacy Policy Acceptance', async({page})=>{
  5  |         
  6  |             // Navigate to MacBook product to add to cart for checkout test
> 7  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
     |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
  8  | 
  9  |         await page.getByRole('button',{name:'Add to Cart'}).click();
  10 |         await page.waitForLoadState('networkidle')
  11 | 
  12 |       
  13 |          // Navigate to checkout page
  14 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  15 | 
  16 |         
  17 |     // Verify Privacy Policy checkbox is present
  18 |     const privacyCheckbox = page.getByRole('checkbox', { name: 'I have read and agree to the Privacy Policy' });
  19 |     await expect(privacyCheckbox).toBeVisible();
  20 | 
  21 |     // Verify it is unchecked by default
  22 |     const isChecked = await privacyCheckbox.isChecked();
  23 |     await expect(isChecked).toBeFalsy();
  24 | 
  25 | 
  26 |     // Verify Privacy Policy link is present and visible
  27 |     const privacyLink = page.getByRole('link').filter({ hasText: 'Privacy Policy' });
  28 |     await expect(privacyLink.first()).toBeVisible();
  29 | 
  30 | 
  31 |     // Fill all required fields except privacy policy checkbox
  32 |     await page.getByRole('textbox', { name: '* First Name' }).fill('John');
  33 |     await page.getByRole('textbox', { name: '* Last Name' }).fill('Doe');
  34 |     await page.getByRole('textbox', { name: '* E-Mail' }).fill('john@example.com');
  35 |     await page.getByRole('textbox', { name: '* Address 1' }).fill('123 Main St');
  36 |     await page.getByRole('textbox', { name: '* City' }).fill('London');
  37 |     await page.getByRole('textbox', { name: '* Post Code' }).fill('SW1A 1AA');
  38 | 
  39 |     
  40 |     // Select country (United Kingdom has ID 222)
  41 |     const countrySelect = page.locator('select[name*="country_id"]').first();
  42 |     await countrySelect.selectOption('222');
  43 |     
  44 |     // Wait for region dropdown to be populated
  45 |     await page.waitForTimeout(1000);
  46 |     
  47 |     // Select region (Greater London has ID 3553)
  48 |     const regionSelect = page.locator('select[name*="zone_id"]').first();
  49 |     await regionSelect.selectOption('3553');
  50 |     
  51 |     const passwordField = page.locator('input[type="password"]').first();
  52 |     await passwordField.fill('Pass123');
  53 | 
  54 |     // Now check the Privacy Policy checkbox
  55 |     await privacyCheckbox.click();
  56 | 
  57 |     // Verify it is now checked after clicking
  58 |     await expect(privacyCheckbox).toBeChecked();
  59 | 
  60 |     // Click again to uncheck
  61 |     await privacyCheckbox.click();
  62 | 
  63 |     // Verify it is unchecked
  64 |     await expect(privacyCheckbox).not.toBeChecked();
  65 | 
  66 | 
  67 |     // Check it again for final state
  68 |     await privacyCheckbox.click();
  69 |     await expect(privacyCheckbox).toBeChecked();
  70 | 
  71 |     // Verify the Continue button is still visible and can be enabled
  72 |     const continueButton = page.getByRole('button', { name: 'Continue' }).first();
  73 |     await expect(continueButton).toBeEnabled();
  74 |     })
  75 | })
```