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
  29 |             // Verify we are on checkout page
  30 |           await expect(page.getByRole('heading',{name:'Checkout',level:1})).toBeVisible();
  31 | 
  32 |               // Verify order summary table is displayed
  33 |               const ordertable= page.getByRole('table')
  34 |               await expect(ordertable).toBeVisible();
  35 | 
  36 |                   // Verify product details in order summary - MacBook should be visible
  37 |     // Use table context to find the specific MacBook link and use first() to disambiguate
  38 |     await expect(page.getByRole('table').getByRole('link',{name:'iPhone'}).first()).toBeVisible();
  39 |     await expect(page.getByRole('table').locator('text=- Model: product 11')).toBeVisible();
  40 | 
  41 |     })
  42 | 
  43 | })
```