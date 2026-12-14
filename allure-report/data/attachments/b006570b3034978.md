# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: guest-checkout.spec.ts >> Checkout Process >> @master Guest Checkout
- Location: tests\guest-checkout.spec.ts:5:3

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByRole('textbox', { name: '* First Name' })
Expected: "Emma"
Received: "Emaa"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" getByRole('textbox', { name: '* First Name' }) with timeout 5000ms
  - waiting for getByRole('textbox', { name: '* First Name' })
    14 × locator resolved to <input value="" type="text" name="firstname" id="input-firstname" class="form-control" placeholder="First Name"/>
       - unexpected value "Emaa"

```

```yaml
- textbox "* First Name":
  - /placeholder: First Name
  - text: Emaa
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
  21 |     await expect(registerRadio).toBeChecked();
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
  44 |     await page.getByRole('textbox', {name:'* First Name'}).fill('Emaa')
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
> 65 |     await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('Emma');
     |                                                                       ^ Error: expect(locator).toHaveValue(expected) failed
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