const { expect } = require("@playwright/test");
const { readExcelData } = require('../utils/excelReader.js');

class HomePage {

    // Define the constructor to initialize the page and locators
    constructor(page) {
        this.page = page;
        this.homePageStart = page.getByRole('button', { name: 'Start' });
        this.submitButton = page.getByRole('button', { name: 'Submit' });
        this.captchaCheckbox = page.locator('//button[normalize-space()="presentation"]');
        this.companyNameInput = page.locator('input[id*="company_name_input_field"]:visible');
        this.adressInput = page.locator('input[id*="address_input_field"]:visible');
        this.einInput = page.locator('input[id*="ein_input_field"]:visible');
        this.sectorInput = page.locator('input[id*="sector_input_field"]:visible');
        this.automationToolInput = page.locator('input[id*="automation_tool_input_field"]:visible');
        this.anualSavingsInput = page.locator('input[id*="annual_saving_input_field"]:visible');
        this.dateInput = page.locator('input[id*="date_input_field"]:visible');
        this.successMessage = page.getByText('SUCCESS!');

    
    }
   
    // Define the method to perform the login action
    async enterData() {

        // Click the "Start" button
        await this.homePageStart.click();
        await this.page.waitForLoadState('load');
        const data = await readExcelData();

        // Iterate through the data and fill the form for each entry
        for (let i = 0; i < Math.min(50, data.length); i++) {
            const row = data[i];
            const randomNum = Math.floor(Math.random() * 8)
            
            // Simulate human-like behavior with random delays and mouse movements to avoid bot detection
            if (randomNum === 0) {
                // Random delay
                const delay = Math.floor(Math.random() * 1800) + 500;
                await this.page.waitForTimeout(delay);


                // Random mouse movement
                const x = Math.floor(Math.random() * 300) + 100;
                const y = Math.floor(Math.random() * 900) + 100;
                await this.page.mouse.move(x, y, { steps: 20 });
            }
            // Additional mouse movement every 10 iterations
            if (i % 10 === 0) {
                await this.page.waitForTimeout(Math.floor(Math.random() * 2000) + 1000);
                const x = Math.floor(Math.random() * 800) + 100;
                const y = Math.floor(Math.random() * 600) + 100;
                await this.page.mouse.move(x, y, { steps: 15 });
            }

            // Wait for the company name input to be visible before filling the form
            await this.companyNameInput.waitFor({ state: 'visible' });

            // Fill the form fields with data from the current row
            await this.companyNameInput.last().fill(String(row.companyName));
            await this.adressInput.last().fill(String(row.address));
            await this.einInput.last().fill(String(row.ein));
            await this.sectorInput.last().fill(String(row.sector));
            await this.automationToolInput.last().fill(String(row.automationTool));
            await this.anualSavingsInput.last().fill(String(row.anualSavings));
            await this.dateInput.last().fill(String(row.date));

            // Handle captcha if present before submitting the form
            try {
                const captchaButton = this.captchaCheckbox;
                if (await captchaButton.isVisible()) {
                    await captchaButton.click();
                    await this.page.waitForTimeout(2000);
                }
            } catch (e) {
                console.log("Captcha no presente, continuando...");
            }

            // Submit the form and wait for the page to load
            await this.submitButton.click();
            await this.page.waitForLoadState('load');

            // Handle captcha if present after submitting the form
            try {
                const captchaButton = this.captchaCheckbox;
                if (await captchaButton.isVisible()) {
                    await captchaButton.click();
                    await this.page.waitForTimeout(2000);
                }
            } catch (e) {
                console.log("Captcha no presente, continuando...");
            }
        }
        
        // Expect the success message to be visible and take a screenshot
        await this.page.waitForLoadState('load');
        await expect(this.successMessage).toBeVisible();
        await this.page.screenshot({ path: 'screenshot.png' });
        
    }
    
}

module.exports = { HomePage };