# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: complete-checkout-flow.spec.ts >> Checkout Process >> @master complete Checkout Flow
- Location: tests\complete-checkout-flow.spec.ts:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button').filter({ hasText: '/Checkout' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button').filter({ hasText: '/Checkout' }) with timeout 5000ms
  - waiting for getByRole('button').filter({ hasText: '/Checkout' })

```

```yaml
- text: " Success: You have added"
- link "iPhone":
  - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
- text: to your
- link "shopping cart":
  - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb
- text: "!"
- button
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
      - link "iPhone":
        - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_1-800x800.jpg
    - img "iPhone"
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_4-800x800.jpg
    - img "iPhone"
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_3-800x800.jpg
    - img "iPhone"
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_5-800x800.jpg
    - img "iPhone"
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_2-800x800.jpg
    - img "iPhone"
  - link "iPhone":
    - /url: https://www.cloudberrystore.services/image/cache/catalog/demo/iphone_6-800x800.jpg
    - img "iPhone"
  - heading "iPhone" [level=1]
  - list:
    - listitem:
      - text: "Brand:"
      - link "Apple":
        - /url: https://www.cloudberrystore.services/index.php?route=product/manufacturer.info&language=en-gb&manufacturer_id=8
    - listitem: "Product Code: product 11"
    - listitem: "Availability: In Stock"
  - paragraph:
    - text:     
    - link "0 reviews":
      - /url: "#"
    - text: /
    - link "Write a review":
      - /url: "#"
  - list:
    - listitem:
      - heading "$123.20" [level=2]
    - listitem: "Ex Tax: $101.00"
  - button ""
  - button ""
  - text: Qty
  - textbox: "1"
  - button "Add to Cart"
  - tablist:
    - tab "Description" [selected]
    - tab "Reviews (0)"
  - tabpanel:
    - paragraph: iPhone is a revolutionary new mobile phone that allows you to make a call by simply tapping a name or number in your address book, a favorites list, or a call log. It also automatically syncs all your contacts from a PC, Mac, or Internet service. And it lets you select and listen to voicemail messages in whatever order you want just like email.
  - heading "Related Products" [level=3]
  - link "Apple Cinema 30\"":
    - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=42
    - img "Apple Cinema 30\""
  - heading "Apple Cinema 30\"" [level=4]:
    - link "Apple Cinema 30\"":
      - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=42
  - paragraph: The 30-inch Apple Cinema HD Display delivers an amazing 2560 x 1600 pixel resolution. Designed speci..
  - text: "$122.00 Ex Tax: $100.00"
  - button ""
  - button ""
  - button ""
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
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test.describe('Checkout Process', ()=>{
  4  |     test('@master complete Checkout Flow',async({page})=>{
  5  | 
  6  |             // Navigate to MacBook product to add to cart for checkout test
  7  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  8  | 
  9  | 
  10 |             // Click Add to Cart button
  11 |         await page.getByRole('button',{name:'Add to Cart'}).click();
  12 | 
  13 |            // Verify success message appears
  14 |         await expect(page.getByText(/Success: You have added/)).toBeVisible();
  15 | 
  16 |           // Verify cart contains product
  17 |         const cartbutton = await page.getByRole('button').filter({hasText:/item/})
  18 |         await expect(cartbutton).toBeVisible();
  19 | 
  20 |         const checkoutbutton= await page.getByRole('button').filter({hasText:'/Checkout'});
> 21 |         await expect(checkoutbutton).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
  22 |     })
  23 | })
```