const { expect } = require("@playwright/test");

class LoginPage {

    // Define the constructor to initialize the page and locators
    constructor(page) {
        this.page = page;
        this.signUpOrLoginButton = page.getByRole('button', { name: 'SIGN UP OR LOGIN' })
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.locator('//button[normalize-space()=\'OR LOGIN\']');
        this.submitLoginButton = page.locator('//button[normalize-space()=\'LOG IN\']');
        this.loggedInAsText = page.getByRole('button', { name: 'Test'});
    }

    // Define the method to perform the login action
    async loginToApplication() {

        // Click the "SIGN UP OR LOGIN" button, fill in the email and password, and submit the login form
        await this.signUpOrLoginButton.click();
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
        await this.emailInput.fill(String(process.env.EMAIL_USER));
        await this.passwordInput.fill(String(process.env.PASSWORD));
        await this.submitLoginButton.click();
        // Wait for the page to load and verify that the "Logged in as" text is visible
        await this.page.waitForLoadState('networkidle');
        await expect(this.loggedInAsText).toBeVisible();
        
        
    }
    
}

module.exports = { LoginPage };