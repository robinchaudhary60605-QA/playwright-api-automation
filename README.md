# Playwright API Automation

This repository contains API automation tests built using Playwright.
It demonstrates complete CRUD operations with authentication handling
and response validation on REST APIs.

## Tech Stack
- Playwright
- TypeScript
- Node.js

## Features
- Token-based authentication using beforeAll hook
- GET, POST, PUT, DELETE API automation
- Response status, body and data validation
- Request chaining using dynamic data (slug)

## Project Structure
tests/
  example.spec.ts   # API CRUD automation tests

## How to Run
1. Install dependencies
   npm install

2. Run tests
   npx playwright test
