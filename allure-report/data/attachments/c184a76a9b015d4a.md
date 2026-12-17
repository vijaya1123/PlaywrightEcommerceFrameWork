# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: complete-checkout-flow.spec.ts >> Checkout Process >> @UI @master complete Checkout Flow
- Location: tests\complete-checkout-flow.spec.ts:5:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
Call log:
  - navigating to "https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import { pseudoRandomBytes } from 'node:crypto';
  3  | 
  4  | test.describe('Checkout Process', ()=>{
  5  |     test('@UI @master complete Checkout Flow',async({page})=>{
  6  | 
  7  |             // Navigate to MacBook product to add to cart for checkout test
> 8  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
     |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
  9  | 
  10 | 
  11 |             // Click Add to Cart button
  12 |         await page.getByRole('button',{name:'Add to Cart'}).click();
  13 | 
  14 |            // Verify success message appears
  15 |         await expect(page.getByText(/Success: You have added/)).toBeVisible();
  16 | 
  17 |           // Verify cart contains product
  18 |         const cartbutton = await page.getByRole('button').filter({hasText:/item/})
  19 |         await expect(cartbutton).toBeVisible();
  20 | 
  21 | 
  22 |          // Navigate to checkout page
  23 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  24 | 
  25 |             // Verify we are on checkout page
  26 |           await expect(page.getByRole('heading',{name:'Checkout',level:1})).toBeVisible();
  27 | 
  28 |           
  29 |     // Step 1: Complete Personal Details
  30 |       await page.getByRole('textbox', {name:'* First Name'}).fill('Vijay')
  31 |      await page.getByRole('textbox', {name:'* Last Name'}).fill('sharma')
  32 |       await page.getByRole('textbox',{name:'* E-Mail'}).fill('test@test.com')
  33 |     
  34 |       await page.getByRole('textbox',{name:'* Address 1'}).fill('Sec1 Dwarka')
  35 | 
  36 |       const address2Field= await  page.getByRole('textbox',{name:'Address 2'})
  37 |       if(await address2Field.isVisible()){
  38 |         await address2Field.fill('Suite 200')
  39 | 
  40 |       }
  41 | 
  42 |       await page.getByRole('textbox',{name:'* City'}).fill('Delhi')
  43 |       await page.getByRole('textbox',{name:'* Post Code'}).fill('110345')
  44 | 
  45 |         // Select country (United Kingdom has ID 222)
  46 |      const countryselect= await page.locator('select[id="input-shipping-country"]').first();
  47 |      await countryselect.selectOption('222')
  48 | 
  49 |           //Conwy
  50 |      const regionselect= await page.locator('select[id="input-shipping-zone"]').first();
  51 |      await regionselect.selectOption('3531')
  52 | 
  53 |      await page.getByRole('textbox',{name:'* Password'}).fill('SecurePassword2024!')
  54 | 
  55 |          // Step 4: Handle Newsletter Subscription (optional)
  56 |      const newslettercheckbox= await page.getByRole('checkbox',{name:'I wish to subscribe to the Your Store newsletter.'})
  57 |      if(await newslettercheckbox.isVisible()){
  58 |         await newslettercheckbox.click();
  59 |         await expect(newslettercheckbox).toBeChecked();
  60 |      }
  61 |  // Step 6: Accept Privacy Policy (required)
  62 |      const privacycheckbox= await page.getByRole('checkbox',{name:'I have read and agree to the Privacy Policy'})
  63 |      await privacycheckbox.click();
  64 |      await expect(privacycheckbox).toBeChecked();
  65 | 
  66 |      await expect(page.getByRole('table')).toBeVisible();
  67 |      await expect(page.getByRole('link',{name:'iPhone'})).toBeVisible();
  68 | 
  69 |          // Verify pricing is displayed
  70 |          await expect(page.getByRole('table').getByText('$123.20').first()).toBeVisible();
  71 |          await  expect(page.getByRole('table').getByText('Sub-Total')).toBeVisible();
  72 |     
  73 | 
  74 |           // Step 7: Verify Continue button is enabled
  75 |           const constbutton = await page.getByRole('button',{name:'Continue'})
  76 |           await expect(constbutton).toBeEnabled();
  77 | 
  78 |              // Verify all required fields are filled with correct values
  79 |              await expect(page.getByRole('textbox',{name:'* First Name'})).toHaveValue('Vijay')
  80 |              await expect(page.getByRole('textbox',{name:'* Last Name'})).toHaveValue('sharma')
  81 |              await expect(page.getByRole('textbox',{name:'* E-Mail'})).toHaveValue('test@test.com')
  82 |              await expect(page.getByRole('textbox',{name:'* Address 1'})).toHaveValue('Sec1 Dwarka')
  83 |              await expect(page.getByRole('textbox',{name:'* City'})).toHaveValue('Delhi')
  84 |              await expect(page.getByRole('textbox',{name:'* Post Code'})).toHaveValue('110345')
  85 | 
  86 |     })
  87 | })
```