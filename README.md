# Playwright Automation Challenge

## Overview
This project implements an automated testing solution using [Playwright] to interact with and validate form submissions on *The Automation Challenge* website. The automation framework is designed to process multiple data entries sourced from an Excel file, simulate human-like interactions to reduce bot detection, and handle captcha interruptions gracefully. Screenshots are generated during execution to provide a visual record of test progress.

---

## Features
- Playwright-based automation for browser interaction and testing  
- Page Object Model (POM) architecture for maintainability and scalability  
- Excel data integration via a utility module (`excelReader.js`)
- .env file for configuration via a utility module (`dotenv`)
- Human-like behavior simulation:
  - Randomized delays
  - Mouse movements
  - Character-by-character typing  
- Captcha detection and handling
- Screenshot capture for documentation and debugging  
- Configurable timeouts to support long-running test scenarios  

---

## Project Structure

    project-root/
    ├── pages/
    │   └── LoginPage.js       # Pages Object containing form automation logic
    │   └── HomePage.js 
    ├── utils/
    │   └── excelReader.js     # Utility for reading Excel test data
    ├── tests/
    │   └── enterdatafromexcel.spec.js       # Playwright test entry point
    │
    ├── playwright.config.js   # Playwright configuration file
    │
    ├── .env                   # Configuration file for test credentials
    └── README.md              # Project documentation


---

## Prerequisites
- Node.js (v16 or higher recommended)  
- Playwright installed via npm  
- ExcelJS or equivalent library for reading Excel files  
- Dotenv for the test credentials

---

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/automation-challenge.git
   cd automation-challenge

3. Install dependencies:
   ```bash
   npm install

5. Install Playwright browsers:
   ```bash
   npx playwright install

## Usage
Run the full test suite: 

    npx playwright test

Run a specific test file:

    npx playwright test tests/enterdatafromexcel.test.js

Screenshots will be saved in the screenshots/ directory.  
Timeouts can be configured globally in playwright.config.js or per test using test.setTimeout().

## Captcha Handling
- Captcha elements are detected dynamically during test execution  
- If required, humanizing and try/catch automatically resolve reCAPTCHA challenges  
- In controlled test environments, captcha should be disabled to ensure uninterrupted automation  

## Future Enhancements
- Enhanced reporting with Playwright’s HTML reporter  
- Continuous Integration (CI) pipeline integration  
- Parameterization of iteration counts and delay ranges  
- Expanded captcha handling with external services  

   




