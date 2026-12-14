# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shipping-address-validation.spec.ts >> Checkout Process >> @master Shipping Address Validation
- Location: tests\shipping-address-validation.spec.ts:10:3

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('select[id="input-shipping-country"]').first()
Expected: ""
Received: "222"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" locator('select[id="input-shipping-country"]').first() with timeout 5000ms
  - waiting for locator('select[id="input-shipping-country"]').first()
    14 × locator resolved to <select class="form-select" name="shipping_country_id" id="input-shipping-country">…</select>
       - unexpected value "222"

```

```yaml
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
  24 |            await page.getByRole('textbox',{name:'* First Name'}).fill('Test')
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
> 44 |     await expect(countrySelect).toHaveValue('')
     |                                 ^ Error: expect(locator).toHaveValue(expected) failed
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