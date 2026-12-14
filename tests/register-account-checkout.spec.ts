import {test,expect} from '@playwright/test'

test.describe('Checkout Process', ()=>{
    test('@New @UI @master  Register Test Case', async({page})=>{

        // Navigate to MacBook product to add to cart for checkout test
        await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40')


        // Click Add to Cart button
        await page.getByRole('button', { name: 'Add to Cart' }).click();

        // Verify success message appears
        await expect(page.getByText(/Success: You have added/)).toBeVisible();

        // Verify cart contains product
        const cartbutton = await page.getByRole('button').filter({ hasText: /item/ })
        await expect(cartbutton).toBeVisible();


        // Navigate to checkout page
        await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb')

        // Verify we are on checkout page
        await expect(page.getByRole('heading', { name: 'Checkout', level: 1 })).toBeVisible();


         // Verify Register Account option is selected by default
         const registerAccountRadio= page.getByRole('radio',{name:'Register Account'})
         await expect(registerAccountRadio).toBeChecked();

         await page.getByRole('textbox',{name:'* First Name'}).fill('James')
         await page.getByRole('textbox',{name:'* Last Name'}).fill('Williams')
         await page.getByRole('textbox',{name:'* E-Mail'}).fill('james.williams@example.com')

         await page.getByRole('textbox',{name:'* Address 1'}).fill('101 Cross Street')
         await page.getByRole('textbox',{name:'* City'}).fill('Leeds1')
         await page.getByRole('textbox',{name:'* Post Code'}).fill('LM1 2BB')
         
    
    // Select country (United Kingdom has ID 222)
    const countrySelect = page.locator('select[name*="country_id"]').first();
    await countrySelect.selectOption('222');
    
    // Wait for region dropdown to be populated
    await page.waitForTimeout(1000);

    
    // Select region/state (West Yorkshire has ID 3536)
    const regionSelect = page.locator('select[name*="zone_id"]').first();
    await regionSelect.selectOption('3536')

    // Fill in password
    const passwordField = page.locator('input[type="password"]').first();
    await passwordField.fill('NewAccount123!');

    // Accept privacy policy (required)
    const privacyCheckbox = page.getByRole('checkbox', { name: 'I have read and agree to the Privacy Policy' });
    await privacyCheckbox.click();
    await expect(privacyCheckbox).toBeChecked()


    // Verify all fields are filled
    await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('James');
    await expect(page.getByRole('textbox', { name: '* Last Name' })).toHaveValue('Williams');
    await expect(page.getByRole('textbox', { name: '* E-Mail' })).toHaveValue('james.williams@example.com');
    await expect(page.getByRole('textbox', { name: '* Address 1' })).toHaveValue('101 Cross Street');
    await expect(page.getByRole('textbox', { name: '* City' })).toHaveValue('Leeds1');
    await expect(page.getByRole('textbox', { name: '* Post Code' })).toHaveValue('LM1 2BB');


    // Verify order summary displays
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.getByRole('link', { name: 'iPhone' })).toBeVisible();

    // Verify Continue button is enabled
    const continueButton = page.getByRole('button', { name: 'Continue' }).first();
    await expect(continueButton).toBeEnabled()


    })
})