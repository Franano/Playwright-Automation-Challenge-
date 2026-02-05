// @ts-check
import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { HomePage } from '../pages/HomePage.js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env' });

  // Login to the application
test('Enter Data From Excel', async ({ page }) => {

  test.setTimeout(240000); // Set timeout to 4 minutes

  // Create an instance of the LoginPage class and navigate to the base URL
  const baseURL = String(process.env.url);
  const loginPage = new LoginPage(page);


  // Navigate to the base URL and perform the login action
  await page.goto(baseURL);
  await loginPage.loginToApplication(); 

  // Create an instance of the HomePage class and perform the action to enter data
  const homePage = new HomePage(page);
  await homePage.enterData();
  
});




