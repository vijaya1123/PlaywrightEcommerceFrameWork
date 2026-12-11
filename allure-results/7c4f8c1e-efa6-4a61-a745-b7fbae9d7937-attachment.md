# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order-comments.spec.ts >> Checkout Process >> @UI @master  Order Comments Test Case
- Location: tests\order-comments.spec.ts:4:5

# Error details

```
ReferenceError: commentField is not defined
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - list [ref=f1e6]:
        - listitem [ref=f1e7]:
          - link "$ Currency " [ref=f1e10] [cursor=pointer]:
            - /url: "#"
            - strong [ref=f1e11]: $
            - text: Currency
            - generic [ref=f1e12]: 
        - listitem
      - list [ref=f1e14]:
        - listitem [ref=f1e15]:
          - link " 123456789" [ref=f1e16] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
            - generic [ref=f1e17]: 
            - text: "123456789"
        - listitem [ref=f1e18]:
          - link " My Account " [ref=f1e20] [cursor=pointer]:
            - /url: "#"
            - generic [ref=f1e21]: 
            - text: My Account
            - generic [ref=f1e22]: 
        - listitem [ref=f1e23]:
          - link " Wish List (0)" [ref=f1e24] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb
            - generic [ref=f1e25]: 
            - text: Wish List (0)
        - listitem [ref=f1e26]:
          - link " Shopping Cart" [ref=f1e27] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
            - generic [ref=f1e28]: 
            - text: Shopping Cart
        - listitem [ref=f1e29]:
          - link " Checkout" [ref=f1e30] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
            - generic [ref=f1e31]: 
            - text: Checkout
  - banner [ref=f1e32]:
    - generic [ref=f1e34]:
      - link [ref=f1e37] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f1e38]
      - generic [ref=f1e40]:
        - textbox "Search" [ref=f1e41]
        - button "" [ref=f1e42] [cursor=pointer]
      - generic [ref=f1e45]:
        - button " 1 item(s) - $123.20" [ref=f1e46] [cursor=pointer]:
          - generic [ref=f1e47]: 
          - text: 1 item(s) - $123.20
        - text:   
  - main [ref=f1e48]:
    - navigation [ref=f1e50]:
      - text: 
      - list [ref=f1e52]:
        - listitem [ref=f1e53]:
          - link "Desktops" [ref=f1e54] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f1e55]:
          - link "Laptops & Notebooks" [ref=f1e56] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f1e57]:
          - link "Components" [ref=f1e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f1e59]:
          - link "Tablets" [ref=f1e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f1e61]:
          - link "Software" [ref=f1e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f1e63]:
          - link "Phones & PDAs" [ref=f1e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f1e65]:
          - link "Cameras" [ref=f1e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f1e67]:
          - link "MP3 Players" [ref=f1e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f1e69]:
      - list [ref=f1e70]:
        - listitem [ref=f1e71]:
          - link "" [ref=f1e72] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f1e74]:
          - link "Shopping Cart" [ref=f1e75] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f1e76]:
          - link "Checkout" [ref=f1e77] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
      - generic [ref=f1e79]:
        - heading "Checkout" [level=1] [ref=f1e80]
        - generic [ref=f1e81]:
          - generic [ref=f1e84]:
            - paragraph [ref=f1e85]:
              - text: If you already have an account with us, please login at the
              - link [ref=f1e86] [cursor=pointer]:
                - /url: index.php?route=account/login&language=en-gb&redirect=https%3A%2F%2Fwww.cloudberrystore.services%2Findex.php?route%3Dcheckout%2Fcheckout%26language%3Den-gb
                - strong [ref=f1e87]: login page
              - text: .
            - group "Your Personal Details" [ref=f1e88]:
              - generic [ref=f1e91]:
                - generic [ref=f1e92]:
                  - radio "Register Account" [checked] [ref=f1e93]
                  - generic [ref=f1e94]: Register Account
                - generic [ref=f1e95]:
                  - radio "Guest Checkout" [ref=f1e96]
                  - generic [ref=f1e97]: Guest Checkout
              - generic [ref=f1e98]:
                - generic [ref=f1e99]:
                  - generic [ref=f1e100]: "* First Name"
                  - textbox "* First Name" [ref=f1e101]:
                    - /placeholder: First Name
                - generic [ref=f1e102]:
                  - generic [ref=f1e103]: "* Last Name"
                  - textbox "* Last Name" [ref=f1e104]:
                    - /placeholder: Last Name
                - generic [ref=f1e105]:
                  - generic [ref=f1e106]: "* E-Mail"
                  - textbox "* E-Mail" [ref=f1e107]:
                    - /placeholder: E-Mail
            - group "Shipping Address" [ref=f1e108]:
              - generic [ref=f1e110]:
                - generic [ref=f1e111]:
                  - generic [ref=f1e112]: Company
                  - textbox "Company" [ref=f1e113]
                - generic [ref=f1e114]:
                  - generic [ref=f1e115]: "* Address 1"
                  - textbox "* Address 1" [ref=f1e116]:
                    - /placeholder: Address 1
                - generic [ref=f1e117]:
                  - generic [ref=f1e118]: Address 2
                  - textbox "Address 2" [ref=f1e119]
                - generic [ref=f1e120]:
                  - generic [ref=f1e121]: "* City"
                  - textbox "* City" [ref=f1e122]:
                    - /placeholder: City
                - generic [ref=f1e123]:
                  - generic [ref=f1e124]: "* Post Code"
                  - textbox "* Post Code" [ref=f1e125]:
                    - /placeholder: Post Code
                - generic [ref=f1e126]:
                  - generic [ref=f1e127]: "* Country"
                  - combobox "* Country" [ref=f1e128]:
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
                - generic [ref=f1e129]:
                  - generic [ref=f1e130]: "* Region / State"
                  - combobox "* Region / State" [ref=f1e131]:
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
            - group "Your Password" [ref=f1e134]:
              - generic [ref=f1e137]:
                - generic [ref=f1e138]: "* Password"
                - textbox "* Password" [ref=f1e139]:
                  - /placeholder: Password
            - generic [ref=f1e142]:
              - generic [ref=f1e143]:
                - generic [ref=f1e144]: I wish to subscribe to the Your Store newsletter.
                - checkbox "I wish to subscribe to the Your Store newsletter." [ref=f1e145]
              - generic [ref=f1e146]:
                - generic [ref=f1e147]:
                  - text: I have read and agree to the
                  - link "Privacy Policy" [ref=f1e148] [cursor=pointer]:
                    - /url: index.php?route=information/information.info&language=en-gb&information_id=3
                - checkbox "I have read and agree to the Privacy Policy" [ref=f1e149]
              - button "Continue" [ref=f1e150] [cursor=pointer]
          - generic [ref=f1e151]:
            - group "Shipping Method" [ref=f1e153]:
              - generic [ref=f1e155]:
                - generic [ref=f1e156]: 
                - textbox "Choose shipping method..." [ref=f1e158]
                - button "Choose" [ref=f1e159] [cursor=pointer]
            - generic [ref=f1e160]:
              - group "Payment Method" [ref=f1e161]:
                - generic [ref=f1e163]:
                  - generic [ref=f1e164]: 
                  - textbox "Choose payment method..." [ref=f1e166]
                  - button "Choose" [ref=f1e167] [cursor=pointer]
              - generic [ref=f1e168]:
                - strong [ref=f1e170]: Add Comments About Your Order
                - textbox "Add Comments About Your Order" [ref=f1e171]
            - generic [ref=f1e172]:
              - table [ref=f1e174]:
                - rowgroup [ref=f1e175]:
                  - row [ref=f1e176]:
                    - columnheader "Product" [ref=f1e177]
                    - columnheader "Total" [ref=f1e178]
                - rowgroup [ref=f1e179]:
                  - row [ref=f1e180]:
                    - cell [ref=f1e181]:
                      - text: 1x
                      - link "iPhone" [ref=f1e182] [cursor=pointer]:
                        - /url: index.php?route=product/product&language=en-gb&product_id=40
                      - list [ref=f1e183]:
                        - listitem [ref=f1e184]: "- Model: product 11"
                    - cell "$123.20" [ref=f1e185]
                - rowgroup [ref=f1e186]:
                  - row [ref=f1e187]:
                    - cell [ref=f1e188]:
                      - strong [ref=f1e189]: Sub-Total
                    - cell "$101.00" [ref=f1e190]
                  - row [ref=f1e191]:
                    - cell [ref=f1e192]:
                      - strong [ref=f1e193]: Eco Tax (-2.00)
                    - cell "$2.00" [ref=f1e194]
                  - row [ref=f1e195]:
                    - cell [ref=f1e196]:
                      - strong [ref=f1e197]: VAT (20%)
                    - cell "$20.20" [ref=f1e198]
                  - row [ref=f1e199]:
                    - cell [ref=f1e200]:
                      - strong [ref=f1e201]: Total
                    - cell "$123.20" [ref=f1e202]
              - generic [ref=f1e204]:
                - button "Confirm Order" [disabled]
  - contentinfo [ref=f1e205]:
    - generic [ref=f1e206]:
      - generic [ref=f1e207]:
        - generic [ref=f1e208]:
          - heading "Information" [level=5] [ref=f1e209]
          - list [ref=f1e210]:
            - listitem [ref=f1e211]:
              - link "Terms & Conditions" [ref=f1e212] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f1e213]:
              - link "Delivery Information" [ref=f1e214] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f1e215]:
              - link "About Us" [ref=f1e216] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f1e217]:
              - link "Privacy Policy" [ref=f1e218] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f1e219]:
          - heading "Customer Service" [level=5] [ref=f1e220]
          - list [ref=f1e221]:
            - listitem [ref=f1e222]:
              - link "Contact Us" [ref=f1e223] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f1e224]:
              - link "Returns" [ref=f1e225] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f1e226]:
              - link "Site Map" [ref=f1e227] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f1e228]:
          - heading "Extras" [level=5] [ref=f1e229]
          - list [ref=f1e230]:
            - listitem [ref=f1e231]:
              - link "Brands" [ref=f1e232] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f1e233]:
              - link "Affiliate" [ref=f1e234] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f1e235]:
              - link "Specials" [ref=f1e236] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb
        - generic [ref=f1e237]:
          - heading "My Account" [level=5] [ref=f1e238]
          - list [ref=f1e239]:
            - listitem [ref=f1e240]:
              - link "My Account" [ref=f1e241] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb
            - listitem [ref=f1e242]:
              - link "Order History" [ref=f1e243] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb
            - listitem [ref=f1e244]:
              - link "Wish List" [ref=f1e245] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f1e246]:
              - link "Newsletter" [ref=f1e247] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb
      - separator [ref=f1e248]
      - paragraph [ref=f1e249]:
        - text: Powered By
        - link "OpenCart" [ref=f1e250] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('Checkout Process', () => {
  4  |     test("@UI @master  Order Comments Test Case", async ({ page }) => {
  5  | 
  6  |         // Navigate to MacBook product to add to cart for checkout test
  7  |         await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')
  8  | 
  9  | 
  10 |         
  11 |         // Click Add to Cart button
  12 |         await page.getByRole('button', { name: 'Add to Cart' }).click();
  13 | 
  14 |         // Verify success message appears
  15 |         await expect(page.getByText(/Success: You have added/)).toBeVisible();
  16 | 
  17 |         // Verify cart contains product
  18 |         const cartbutton = await page.getByRole('button').filter({ hasText: /item/ })
  19 |         await expect(cartbutton).toBeVisible();
  20 | 
  21 |         // Navigate to checkout page
  22 |         await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')
  23 | 
  24 |         // Wait for page to fully load
  25 |         await page.waitForLoadState('networkidle');
  26 | 
  27 |      
  28 |          // Verify comments section is visible on the checkout page
  29 |     const commentsField = page.locator('textarea[name*="comment"]');
  30 |     await expect(commentsField).toBeVisible();
  31 | 
  32 | 
  33 |         // Verify comments Label section is visible on the checkout page
  34 |         const commentLabel = page.getByText('Add Comments About Your Order')
  35 |         await expect(commentLabel).toBeVisible();
  36 | 
  37 |         // Enter comments about the order
  38 |         const commentval = "this is for Testing"
> 39 |         commentField.fill(commentval)
     |         ^ ReferenceError: commentField is not defined
  40 | 
  41 |         // Verify the comments are captured in the field
  42 |         await expect(commentField).toHaveValue(commentval);
  43 | 
  44 |         //clear the comment field
  45 |         await commentField.clear();
  46 |         await expect(commentField).toHaveValue('')
  47 | 
  48 |         //Type another comment
  49 |         const anothercomment = "this is sec comment"
  50 |         await commentField.fill(anothercomment)
  51 |         await expect(commentField).toHaveValue(anothercomment)
  52 | 
  53 |         // Test that comments can be left empty (optional field)
  54 |         await commentField.clear();
  55 |         await expect(commentField).toHaveValue('')
  56 | 
  57 |         // Verify that the comments field does not have a required attribute (it's optional)
  58 |         const hasreq = await commentField.getAttribute('required')
  59 |         expect(hasreq).toBeNull();
  60 | 
  61 |         // Fill comments one more time for final state
  62 |         await commentField.fill('Please deliver after 5 PM on weekdays.');
  63 |         await expect(commentField).toHaveValue('Please deliver after 5 PM on weekdays.');
  64 | 
  65 |         // Verify field is still editable after multiple interactions
  66 |         await commentField.clear();
  67 |         await expect(commentField).toHaveValue('');
  68 | 
  69 |         const finalComment = 'Special handling required - fragile items inside.';
  70 |         await commentField.fill(finalComment);
  71 |         await expect(commentField).toHaveValue(finalComment);
  72 |         //Windows/Linux: Shift + Alt + F
  73 | 
  74 | 
  75 | 
  76 | 
  77 | 
  78 |     })
  79 | })
```