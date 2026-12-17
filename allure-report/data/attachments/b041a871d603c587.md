# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register-account-checkout.spec.ts >> Checkout Process >> @UI @master  Register Test Case
- Location: tests\register-account-checkout.spec.ts:4:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByRole('textbox', { name: '* Address 1' })
Expected: "101 Cross Street"
Received: "999 Church Street"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" getByRole('textbox', { name: '* Address 1' }) with timeout 5000ms
  - waiting for getByRole('textbox', { name: '* Address 1' })
    14 × locator resolved to <input value="" type="text" class="form-control" placeholder="Address 1" name="shipping_address_1" id="input-shipping-address-1"/>
       - unexpected value "999 Church Street"

```

```yaml
- textbox "* Address 1":
  - /placeholder: Address 1
  - text: 999 Church Street
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test.describe('Checkout Process', ()=>{
  4  |     test('@UI @master  Register Test Case', async({page})=>{
  5  | 
  6  |         // Navigate to MacBook product to add to cart for checkout test
  7  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  8  | 
  9  | 
  10 |         // Click Add to Cart button
  11 |         await page.getByRole('button', { name: 'Add to Cart' }).click();
  12 | 
  13 |         // Verify success message appears
  14 |         await expect(page.getByText(/Success: You have added/)).toBeVisible();
  15 | 
  16 |         // Verify cart contains product
  17 |         const cartbutton = await page.getByRole('button').filter({ hasText: /item/ })
  18 |         await expect(cartbutton).toBeVisible();
  19 | 
  20 | 
  21 |         // Navigate to checkout page
  22 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  23 | 
  24 |         // Verify we are on checkout page
  25 |         await expect(page.getByRole('heading', { name: 'Checkout', level: 1 })).toBeVisible();
  26 | 
  27 | 
  28 |          // Verify Register Account option is selected by default
  29 |          const registerAccountRadio= page.getByRole('radio',{name:'Register Account'})
  30 |          await expect(registerAccountRadio).toBeChecked();
  31 | 
  32 |          await page.getByRole('textbox',{name:'* First Name'}).fill('James')
  33 |          await page.getByRole('textbox',{name:'* Last Name'}).fill('Williams')
  34 |          await page.getByRole('textbox',{name:'* E-Mail'}).fill('james.williams@example.com')
  35 | 
  36 |          await page.getByRole('textbox',{name:'* Address 1'}).fill('999 Church Street')
  37 |          await page.getByRole('textbox',{name:'* City'}).fill('Leeds')
  38 |          await page.getByRole('textbox',{name:'* Post Code'}).fill('LS1 1AA')
  39 |          
  40 |     
  41 |     // Select country (United Kingdom has ID 222)
  42 |     const countrySelect = page.locator('select[name*="country_id"]').first();
  43 |     await countrySelect.selectOption('222');
  44 |     
  45 |     // Wait for region dropdown to be populated
  46 |     await page.waitForTimeout(1000);
  47 | 
  48 |     
  49 |     // Select region/state (West Yorkshire has ID 3536)
  50 |     const regionSelect = page.locator('select[name*="zone_id"]').first();
  51 |     await regionSelect.selectOption('3536')
  52 | 
  53 |     // Fill in password
  54 |     const passwordField = page.locator('input[type="password"]').first();
  55 |     await passwordField.fill('NewAccount123!');
  56 | 
  57 |     // Accept privacy policy (required)
  58 |     const privacyCheckbox = page.getByRole('checkbox', { name: 'I have read and agree to the Privacy Policy' });
  59 |     await privacyCheckbox.click();
  60 |     await expect(privacyCheckbox).toBeChecked()
  61 | 
  62 | 
  63 |     // Verify all fields are filled
  64 |     await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('James');
  65 |     await expect(page.getByRole('textbox', { name: '* Last Name' })).toHaveValue('Williams');
  66 |     await expect(page.getByRole('textbox', { name: '* E-Mail' })).toHaveValue('james.williams@example.com');
> 67 |     await expect(page.getByRole('textbox', { name: '* Address 1' })).toHaveValue('101 Cross Street');
     |                                                                      ^ Error: expect(locator).toHaveValue(expected) failed
  68 |     await expect(page.getByRole('textbox', { name: '* City' })).toHaveValue('Leeds1');
  69 |     await expect(page.getByRole('textbox', { name: '* Post Code' })).toHaveValue('LM1 2BB');
  70 | 
  71 | 
  72 |     // Verify order summary displays
  73 |     await expect(page.getByRole('table')).toBeVisible();
  74 |     await expect(page.getByRole('link', { name: 'MacBook' })).toBeVisible();
  75 | 
  76 |     // Verify Continue button is enabled
  77 |     const continueButton = page.getByRole('button', { name: 'Continue' }).first();
  78 |     await expect(continueButton).toBeEnabled()
  79 | 
  80 | 
  81 |     })
  82 | })
```