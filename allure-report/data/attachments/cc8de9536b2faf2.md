# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order-summary-display.spec.ts >> Checkout Process >> @UI @master Order Summary Display Test Case
- Location: tests\order-summary-display.spec.ts:6:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
Call log:
  - navigating to "https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import {table} from 'node:console'
  3  | import { execPath } from 'node:process'
  4  | 
  5  | test.describe('Checkout Process', ()=>{
  6  |     test('@UI @master Order Summary Display Test Case', async({page})=>{
  7  | 
  8  |         
  9  |             // Navigate to MacBook product to add to cart for checkout test
> 10 |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
     |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
  11 | 
  12 | 
  13 |             // Click Add to Cart button
  14 |         await page.getByRole('button',{name:'Add to Cart'}).click();
  15 | 
  16 |            // Verify success message appears
  17 |         await expect(page.getByText(/Success: You have added/)).toBeVisible();
  18 | 
  19 |           // Verify cart contains product
  20 |         const cartbutton = await page.getByRole('button').filter({hasText:/item/})
  21 |         await expect(cartbutton).toBeVisible();
  22 | 
  23 |         //const checkoutbutton= await page.getByRole('button').filter({hasText:'/Checkout'});
  24 |         //await expect(checkoutbutton).toBeVisible();
  25 | 
  26 |          // Navigate to checkout page
  27 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  28 | 
  29 |          // Wait for page to fully load - be patient with parallel execution
  30 |          await page.waitForLoadState('networkidle');
  31 | 
  32 |             // Verify we are on checkout page
  33 |           await expect(page.getByRole('heading',{name:'Checkout',level:1})).toBeVisible();
  34 | 
  35 |               // Verify order summary table is displayed
  36 |               const ordertable= page.getByRole('table')
  37 |               await expect(ordertable).toBeVisible();
  38 | 
  39 |                   // Verify product details in order summary - MacBook should be visible
  40 |     // Use table context to find the specific MacBook link and use first() to disambiguate
  41 |     await expect(page.getByRole('table').getByRole('link',{name:'iPhone'}).first()).toBeVisible();
  42 |     await expect(page.getByRole('table').locator('text=- Model: product 11')).toBeVisible();
  43 | 
  44 | 
  45 | 
  46 |         // Verify product price is displayed ($602.00)
  47 |         const price= page.getByRole('table').getByText('$123.20').first();
  48 |         await expect(price).toBeVisible();
  49 | 
  50 |             // Verify Sub-Total is displayed (in table context)
  51 |             await expect(page.getByRole('table').getByText('Sub-Total')).toBeVisible();
  52 | 
  53 |              // Verify Eco Tax is displayed (in table context)
  54 |              await expect(page.getByRole('table').getByText('Eco Tax (-2.00)')).toBeVisible();
  55 | 
  56 |              
  57 |                // Verify VAT (20%) is displayed (in table context)
  58 |                await expect(page.getByRole('table').getByText('VAT (20%)')).toBeVisible();
  59 | 
  60 |                    // Verify Total is displayed (in table context - use first to avoid ambiguity)
  61 |                    const total= await page.getByRole('table').getByText('Total').first();
  62 |                    await expect(total).toBeVisible();
  63 | 
  64 |                     // Verify quantity is shown as 1x
  65 |                     const quantitylocator= page.getByRole('table').getByText('1x')
  66 |                     await expect(quantitylocator).toBeVisible();
  67 | 
  68 | 
  69 | 
  70 |     })
  71 | 
  72 | })
```