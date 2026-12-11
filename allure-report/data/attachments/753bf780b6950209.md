# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order-summary-display.spec.ts >> Checkout Process >> @UI @master Order Summary Display Test Case
- Location: tests\order-summary-display.spec.ts:6:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('table').getByText('Eco Tax (-2.00)').getByText('$2.00')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('table').getByText('Eco Tax (-2.00)').getByText('$2.00') with timeout 5000ms
  - waiting for getByRole('table').getByText('Eco Tax (-2.00)').getByText('$2.00')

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
      - link "Shopping Cart":
        - /url: https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb
    - listitem:
      - link "Checkout":
        - /url: https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb
  - heading "Checkout" [level=1]
  - paragraph:
    - text: If you already have an account with us, please login at the
    - link "login page":
      - /url: https://www.cloudberrystore.services/index.php?route=account/login&language=en-gb&redirect=https%3A%2F%2Fwww.cloudberrystore.services%2Findex.php?route%3Dcheckout%2Fcheckout%26language%3Den-gb
      - strong: login page
    - text: .
  - group "Your Personal Details":
    - text: Your Personal Details
    - radio "Register Account" [checked]
    - text: Register Account
    - radio "Guest Checkout"
    - text: Guest Checkout * First Name
    - textbox "* First Name":
      - /placeholder: First Name
    - text: "* Last Name"
    - textbox "* Last Name":
      - /placeholder: Last Name
    - text: "* E-Mail"
    - textbox "* E-Mail":
      - /placeholder: E-Mail
  - group "Shipping Address":
    - text: Shipping Address Company
    - textbox "Company"
    - text: "* Address 1"
    - textbox "* Address 1":
      - /placeholder: Address 1
    - text: Address 2
    - textbox "Address 2"
    - text: "* City"
    - textbox "* City":
      - /placeholder: City
    - text: "* Post Code"
    - textbox "* Post Code":
      - /placeholder: Post Code
    - text: "* Country"
    - combobox "* Country":
      - option "--- Please Select ---"
      - option "Aaland Islands"
      - option "Afghanistan"
      - option "Albania"
      - option "Algeria"
      - option "American Samoa"
      - option "Andorra"
      - option "Angola"
      - option "Anguilla"
      - option "Antarctica"
      - option "Antigua and Barbuda"
      - option "Argentina"
      - option "Armenia"
      - option "Aruba"
      - option "Ascension Island (British)"
      - option "Australia"
      - option "Austria"
      - option "Azerbaijan"
      - option "Bahrain"
      - option "Bangladesh"
      - option "Barbados"
      - option "Belarus"
      - option "Belgium"
      - option "Belize"
      - option "Benin"
      - option "Bermuda"
      - option "Bhutan"
      - option "Bolivia"
      - option "Bonaire, Sint Eustatius and Saba"
      - option "Bosnia and Herzegovina"
      - option "Botswana"
      - option "Bouvet Island"
      - option "Brazil"
      - option "British Indian Ocean Territory"
      - option "Brunei"
      - option "Bulgaria"
      - option "Burkina Faso"
      - option "Burundi"
      - option "Cambodia"
      - option "Cameroon"
      - option "Canada"
      - option "Canary Islands"
      - option "Cape Verde"
      - option "Cayman Islands"
      - option "Central African Republic"
      - option "Chad"
      - option "Chile"
      - option "China"
      - option "Christmas Island"
      - option "Cocos (Keeling) Islands"
      - option "Colombia"
      - option "Comoros"
      - option "Congo"
      - option "Cook Islands"
      - option "Costa Rica"
      - option "Cote D'Ivoire"
      - option "Croatia"
      - option "Cuba"
      - option "Curacao"
      - option "Cyprus"
      - option "Czech Republic"
      - option "Democratic Republic of the Congo"
      - option "Denmark"
      - option "Djibouti"
      - option "Dominica"
      - option "Dominican Republic"
      - option "Ecuador"
      - option "Egypt"
      - option "El Salvador"
      - option "Equatorial Guinea"
      - option "Eritrea"
      - option "Estonia"
      - option "Eswatini"
      - option "Ethiopia"
      - option "Falkland Islands (Malvinas)"
      - option "Faroe Islands"
      - option "Fiji"
      - option "Finland"
      - option "France, Metropolitan"
      - option "French Guiana"
      - option "French Polynesia"
      - option "French Southern Territories"
      - option "Gabon"
      - option "Georgia"
      - option "Germany"
      - option "Ghana"
      - option "Gibraltar"
      - option "Greece"
      - option "Greenland"
      - option "Grenada"
      - option "Guadeloupe"
      - option "Guam"
      - option "Guatemala"
      - option "Guernsey"
      - option "Guinea"
      - option "Guinea-Bissau"
      - option "Guyana"
      - option "Haiti"
      - option "Heard and Mc Donald Islands"
      - option "Honduras"
      - option "Hong Kong"
      - option "Hungary"
      - option "Iceland"
      - option "India"
      - option "Indonesia"
      - option "Iran (Islamic Republic of)"
      - option "Iraq"
      - option "Ireland"
      - option "Isle of Man"
      - option "Israel"
      - option "Italy"
      - option "Jamaica"
      - option "Japan"
      - option "Jersey"
      - option "Jordan"
      - option "Kazakhstan"
      - option "Kenya"
      - option "Kiribati"
      - option "Kosovo, Republic of"
      - option "Kuwait"
      - option "Kyrgyzstan"
      - option "Lao People's Democratic Republic (the)"
      - option "Latvia"
      - option "Lebanon"
      - option "Lesotho"
      - option "Liberia"
      - option "Libya"
      - option "Liechtenstein"
      - option "Lithuania"
      - option "Luxembourg"
      - option "Macau"
      - option "Madagascar"
      - option "Malawi"
      - option "Malaysia"
      - option "Maldives"
      - option "Mali"
      - option "Malta"
      - option "Marshall Islands"
      - option "Martinique"
      - option "Mauritania"
      - option "Mauritius"
      - option "Mayotte"
      - option "Mexico"
      - option "Micronesia, Federated States of"
      - option "Moldova, Republic of"
      - option "Monaco"
      - option "Mongolia"
      - option "Montenegro"
      - option "Montserrat"
      - option "Morocco"
      - option "Mozambique"
      - option "Myanmar"
      - option "Namibia"
      - option "Nauru"
      - option "Nepal"
      - option "Netherlands"
      - option "Netherlands Antilles"
      - option "New Caledonia"
      - option "New Zealand"
      - option "Nicaragua"
      - option "Niger"
      - option "Nigeria"
      - option "Niue"
      - option "Norfolk Island"
      - option "North Korea"
      - option "North Macedonia"
      - option "Northern Mariana Islands"
      - option "Norway"
      - option "Occupied Palestinian Territory"
      - option "Oman"
      - option "Pakistan"
      - option "Palau"
      - option "Panama"
      - option "Papua New Guinea"
      - option "Paraguay"
      - option "Peru"
      - option "Philippines"
      - option "Pitcairn"
      - option "Poland"
      - option "Portugal"
      - option "Puerto Rico"
      - option "Qatar"
      - option "Republic of Türkiye"
      - option "Reunion"
      - option "Romania"
      - option "Russian Federation (the)"
      - option "Rwanda"
      - option "Saint Kitts and Nevis"
      - option "Saint Lucia"
      - option "Saint Vincent and the Grenadines"
      - option "Samoa"
      - option "San Marino"
      - option "Sao Tome and Principe"
      - option "Saudi Arabia"
      - option "Senegal"
      - option "Serbia"
      - option "Seychelles"
      - option "Sierra Leone"
      - option "Singapore"
      - option "Slovak Republic"
      - option "Slovenia"
      - option "Solomon Islands"
      - option "Somalia"
      - option "South Africa"
      - option "South Georgia & South Sandwich Islands"
      - option "South Korea"
      - option "South Sudan"
      - option "Spain"
      - option "Sri Lanka"
      - option "St. Barthelemy"
      - option "St. Helena"
      - option "St. Martin (French part)"
      - option "St. Pierre and Miquelon"
      - option "Sudan"
      - option "Suriname"
      - option "Svalbard and Jan Mayen Islands"
      - option "Sweden"
      - option "Switzerland"
      - option "Syrian Arab Republic"
      - option "Taiwan"
      - option "Tajikistan"
      - option "Tanzania, United Republic of"
      - option "Thailand"
      - option "The Bahamas"
      - option "The Gambia"
      - option "Timor-Leste"
      - option "Togo"
      - option "Tokelau"
      - option "Tonga"
      - option "Trinidad and Tobago"
      - option "Tristan da Cunha"
      - option "Tunisia"
      - option "Turkmenistan"
      - option "Turks and Caicos Islands"
      - option "Tuvalu"
      - option "Uganda"
      - option "Ukraine"
      - option "United Arab Emirates"
      - option "United Kingdom" [selected]
      - option "United States"
      - option "United States Minor Outlying Islands"
      - option "Uruguay"
      - option "Uzbekistan"
      - option "Vanuatu"
      - option "Vatican City State (Holy See)"
      - option "Venezuela"
      - option "Viet Nam"
      - option "Virgin Islands (British)"
      - option "Virgin Islands (U.S.)"
      - option "Wallis and Futuna Islands"
      - option "Western Sahara"
      - option "Yemen"
      - option "Zambia"
      - option "Zimbabwe"
    - text: "* Region / State"
    - combobox "* Region / State":
      - option "--- Please Select ---" [selected]
      - option "Aberdeen"
      - option "Aberdeenshire"
      - option "Anglesey"
      - option "Angus"
      - option "Argyll and Bute"
      - option "Bedfordshire"
      - option "Berkshire"
      - option "Blaenau Gwent"
      - option "Bridgend"
      - option "Bristol"
      - option "Buckinghamshire"
      - option "Caerphilly"
      - option "Cambridgeshire"
      - option "Cardiff"
      - option "Carmarthenshire"
      - option "Ceredigion"
      - option "Cheshire"
      - option "Clackmannanshire"
      - option "Conwy"
      - option "Cornwall"
      - option "County Antrim"
      - option "County Armagh"
      - option "County Down"
      - option "County Fermanagh"
      - option "County Londonderry"
      - option "County Tyrone"
      - option "Cumbria"
      - option "Denbighshire"
      - option "Derbyshire"
      - option "Devon"
      - option "Dorset"
      - option "Dumfries and Galloway"
      - option "Dundee"
      - option "Durham"
      - option "East Ayrshire"
      - option "East Dunbartonshire"
      - option "East Lothian"
      - option "East Renfrewshire"
      - option "East Riding of Yorkshire"
      - option "East Sussex"
      - option "Edinburgh"
      - option "Essex"
      - option "Falkirk"
      - option "Fife"
      - option "Flintshire"
      - option "Glasgow"
      - option "Gloucestershire"
      - option "Greater London"
      - option "Greater Manchester"
      - option "Gwynedd"
      - option "Hampshire"
      - option "Herefordshire"
      - option "Hertfordshire"
      - option "Highlands"
      - option "Inverclyde"
      - option "Isle of Wight"
      - option "Kent"
      - option "Lancashire"
      - option "Leicestershire"
      - option "Lincolnshire"
      - option "Merseyside"
      - option "Merthyr Tydfil"
      - option "Midlothian"
      - option "Monmouthshire"
      - option "Moray"
      - option "Neath Port Talbot"
      - option "Newport"
      - option "Norfolk"
      - option "North Ayrshire"
      - option "North Lanarkshire"
      - option "North Yorkshire"
      - option "Northamptonshire"
      - option "Northumberland"
      - option "Nottinghamshire"
      - option "Orkney Islands"
      - option "Oxfordshire"
      - option "Pembrokeshire"
      - option "Perth and Kinross"
      - option "Powys"
      - option "Renfrewshire"
      - option "Rhondda Cynon Taff"
      - option "Rutland"
      - option "Scottish Borders"
      - option "Shetland Islands"
      - option "Shropshire"
      - option "Somerset"
      - option "South Ayrshire"
      - option "South Lanarkshire"
      - option "South Yorkshire"
      - option "Staffordshire"
      - option "Stirling"
      - option "Suffolk"
      - option "Surrey"
      - option "Swansea"
      - option "Torfaen"
      - option "Tyne and Wear"
      - option "Vale of Glamorgan"
      - option "Warwickshire"
      - option "West Dunbartonshire"
      - option "West Lothian"
      - option "West Midlands"
      - option "West Sussex"
      - option "West Yorkshire"
      - option "Western Isles"
      - option "Wiltshire"
      - option "Worcestershire"
      - option "Wrexham"
  - group "Your Password":
    - text: Your Password * Password
    - textbox "* Password":
      - /placeholder: Password
  - text: I wish to subscribe to the Your Store newsletter.
  - checkbox "I wish to subscribe to the Your Store newsletter."
  - text: I have read and agree to the
  - link "Privacy Policy":
    - /url: https://www.cloudberrystore.services/index.php?route=information/information.info&language=en-gb&information_id=3
  - checkbox "I have read and agree to the Privacy Policy"
  - button "Continue"
  - group "Shipping Method":
    - text: Shipping Method 
    - textbox "Choose shipping method..."
    - button "Choose"
  - group "Payment Method":
    - text: Payment Method 
    - textbox "Choose payment method..."
    - button "Choose"
  - strong: Add Comments About Your Order
  - textbox "Add Comments About Your Order"
  - table:
    - rowgroup:
      - row "Product Total":
        - columnheader "Product"
        - columnheader "Total"
    - rowgroup:
      - 'row "1x iPhone - Model: product 11 $123.20"':
        - 'cell "1x iPhone - Model: product 11"':
          - text: 1x
          - link "iPhone":
            - /url: https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40
          - list:
            - listitem: "- Model: product 11"
        - cell "$123.20"
    - rowgroup:
      - row "Sub-Total $101.00":
        - cell "Sub-Total":
          - strong: Sub-Total
        - cell "$101.00"
      - row "Eco Tax (-2.00) $2.00":
        - cell "Eco Tax (-2.00)":
          - strong: Eco Tax (-2.00)
        - cell "$2.00"
      - row "VAT (20%) $20.20":
        - cell "VAT (20%)":
          - strong: VAT (20%)
        - cell "$20.20"
      - row "Total $123.20":
        - cell "Total":
          - strong: Total
        - cell "$123.20"
  - button "Confirm Order" [disabled]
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
  2  | import {table} from 'node:console'
  3  | import { execPath } from 'node:process'
  4  | 
  5  | test.describe('Checkout Process', ()=>{
  6  |     test('@UI @master Order Summary Display Test Case', async({page})=>{
  7  | 
  8  |         
  9  |             // Navigate to MacBook product to add to cart for checkout test
  10 |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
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
  30 |     await page.waitForLoadState('networkidle');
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
  45 |       // Verify Sub-Total have price is displayed ($101.00)
  46 |        // await expect(page.getByRole('table').getByText('Sub-Total').getByText('$101.00')).toBeVisible();
  47 | 
  48 |             
  49 |       // Verify Eco Tax (-2.00) have price is displayed ($101.00)
> 50 |          await expect(page.getByRole('table').getByText('Eco Tax (-2.00)').getByText('$2.00')).toBeVisible();
     |                                                                                                ^ Error: expect(locator).toBeVisible() failed
  51 | 
  52 | 
  53 |             // Verify VAT (20%) have price is displayed ($20.00)
  54 |          await expect(page.getByRole('table').getByText('VAT (20%)').getByText('$20.20')).toBeVisible();
  55 | 
  56 | 
  57 | 
  58 |         // Verify product price is displayed ($602.00)
  59 |         const price= page.getByRole('table').getByText('$123.20').first();
  60 |         await expect(price).toBeVisible();
  61 | 
  62 |             // Verify Sub-Total is displayed (in table context)
  63 |             await expect(page.getByRole('table').getByText('Sub-Total')).toBeVisible();
  64 | 
  65 |              // Verify Eco Tax is displayed (in table context)
  66 |              await expect(page.getByRole('table').getByText('Eco Tax (-2.00)')).toBeVisible();
  67 | 
  68 |              
  69 |                // Verify VAT (20%) is displayed (in table context)
  70 |                await expect(page.getByRole('table').getByText('VAT (20%)')).toBeVisible();
  71 | 
  72 |                    // Verify Total is displayed (in table context - use first to avoid ambiguity)
  73 |                    const total= await page.getByRole('table').getByText('Total').first();
  74 |                    await expect(total).toBeVisible();
  75 | 
  76 |                     // Verify quantity is shown as 1x
  77 |                     const quantitylocator= page.getByRole('table').getByText('1x')
  78 |                     await expect(quantitylocator).toBeVisible();
  79 | 
  80 | 
  81 | 
  82 |     })
  83 | 
  84 | })
```