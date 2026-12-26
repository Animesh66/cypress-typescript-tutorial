# Cypress with TypeScript tutorial

Code for the YouTube series **Cypress with TypeScript** on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh): 20 lectures, from beginner to advanced, with a real demo shop.

This is the branch of **lecture 15: Cypress configuration, environments and secrets: cy.env vs Cypress.expose**. It has the project exactly as it is at the end of that lecture. The finished project is in the `main` branch.

## Before you start

- Install [Node.js](https://nodejs.org) 22, 24 or 26, Google Chrome and Git.
- Start the demo shop, which we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). It needs MongoDB. The shop opens on http://localhost:5173 and its API on http://localhost:3000.
- For the UI actions (lecture 8), start [demo-ui-actions-perform](https://github.com/Animesh66/demo-ui-actions-perform) on port 5174: `npm install`, then `npm run dev -- --port 5174`.

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/cypress-typescript-tutorial.git
cd cypress-typescript-tutorial
git checkout lecture-15-configuration
npm install
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05-assertions`.

## Run the tests

```bash
npx cypress open                  # the Cypress app
npx cypress run --browser chrome  # all tests in the terminal
```

From lecture 15 on, the project reads a password from `cypress.env.json`. Copy the example file first: `cp cypress.env.example.json cypress.env.json`

The `cy.prompt` test of lecture 18 needs your own free Cypress Cloud project. Put your project id in `cypress.config.ts` and your record key in the environment variable `CYPRESS_RECORD_KEY`, then start `npm run cy:ai`. Without it, this one test is skipped.

## All lectures

| Lecture | Topic | Branch |
| --- | --- | --- |
| 1 | Introduction to Cypress with TypeScript: what we will build | [`lecture-01-introduction`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-01-introduction) |
| 2 | Install Cypress with TypeScript from scratch | [`lecture-02-setup`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-02-setup) |
| 3 | Write your first Cypress test in TypeScript | [`lecture-03-first-test`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-03-first-test) |
| 4 | Cypress locators: getByRole, getByText, contains and data-cy | [`lecture-04-locators`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-04-locators) |
| 5 | Cypress assertions, retry-ability and timeouts explained | [`lecture-05-assertions`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-05-assertions) |
| 6 | Cypress forms: type, check, select, date and keyboard | [`lecture-06-forms`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-06-forms) |
| 7 | Cypress command queue, then, aliases, hooks and test isolation | [`lecture-07-command-queue`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-07-command-queue) |
| 8 | Cypress alerts, iframes, new tabs, hover, drag and drop, file upload | [`lecture-08-ui-actions`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-08-ui-actions) |
| 9 | Cypress fixtures and data driven testing with TypeScript | [`lecture-09-fixtures`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-09-fixtures) |
| 10 | Cypress custom commands and custom queries with TypeScript types | [`lecture-10-custom-commands`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-10-custom-commands) |
| 11 | Cypress Page Object Model with TypeScript: a full checkout test | [`lecture-11-page-objects`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-11-page-objects) |
| 12 | cy.intercept explained: spy, mock and change network requests in Cypress | [`lecture-12-intercept`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-12-intercept) |
| 13 | API testing with Cypress and TypeScript: cy.request | [`lecture-13-api-testing`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-13-api-testing) |
| 14 | cy.session: log in once and make Cypress tests much faster | [`lecture-14-session`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-14-session) |
| 15 | Cypress configuration, environments and secrets: cy.env vs Cypress.expose | [`lecture-15-configuration`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-15-configuration) |
| 16 | Debug Cypress tests, fix flaky tests and create an HTML report | [`lecture-16-debugging-reports`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-16-debugging-reports) |
| 17 | Cypress component testing with React, Vite and TypeScript | [`lecture-17-component-testing`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-17-component-testing) |
| 18 | Cypress AI: Studio AI and cy.prompt, write tests in plain English | [`lecture-18-ai-studio-prompt`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-18-ai-studio-prompt) |
| 19 | cypress tap and Cypress AI Skills: let AI agents run and fix your tests | [`lecture-19-ai-agents`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-19-ai-agents) |
| 20 | Cypress in GitHub Actions, parallel tests and 10 interview questions | [`lecture-20-ci-interview`](https://github.com/Animesh66/cypress-typescript-tutorial/tree/lecture-20-ci-interview) |
