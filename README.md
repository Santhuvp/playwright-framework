# Playwright + TypeScript Test Framework

# Playwright + TypeScript Test Framework

End-to-end and API test automation framework built with Playwright and TypeScript,
tested against [Saucedemo](https://www.saucedemo.com) and
[Restful-Booker](https://restful-booker.herokuapp.com).

## Features
- Page Object Model (`pages/`)
- Custom fixtures for page objects and API test data (`fixtures/`)
- Authentication once per run with `storageState` (setup project)
- Environment configuration with `.env` (credentials never committed)
- API tests with the `request` fixture, including create → fetch → delete
- GitHub Actions CI, with the HTML report uploaded as an artifact

## Project structure
├── .github
│   └── workflows
│       └── playwright.yml
├── fixtures
│   └── fixtures.ts
├── pages
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── playwright
│   └── .auth
│       └── user.json
├── tests
│   ├── api
│   │   ├── booking.api.spec.ts
│   │   └── fixture.test.spec.ts
│   ├── add-to-cart.spec.ts
│   ├── auth.setup.ts
│   ├── auto-login.spec.ts
│   ├── checkout.spec.ts
│   ├── context-experiment.spec.ts
│   ├── invalid-login.spec.ts
│   ├── login.spec.ts
│   ├── pom-checkout.spec.ts
│   ├── simple-atc.spec.ts
│   └── simple-checkout.spec.ts
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.ts
└── README.md

## Setup
1. `npm install`
2. `npx playwright install`
3. Copy `.env.example` to `.env` and fill in the values

## Run the tests
- All tests: `npx playwright test`
- One file: `npx playwright test tests/<file>.spec.ts`
- UI mode: `npx playwright test --ui`
- Open the last report: `npx playwright show-report`

## What I learned / design decisions
- Imports worked on my Mac but failed in GitHub Actions, because macOS ignores letter case in file names and Linux doesn't. I made every import match the file name exactly, and I enabled forceConsistentCasingInFileNames in tsconfig.json so the compiler catches it locally.
- After moving the base URL and credentials into .env, CI failed because .env is (correctly) not committed. I supplied the values through the workflow, using GitHub Variables for the URL and username and a Secret for the password.
- My second browser context unexpectedly inherited the saved login from the project config, so my 'logged-out' check failed. I made the empty session explicit with storageState: { cookies: [], origins: [] }
