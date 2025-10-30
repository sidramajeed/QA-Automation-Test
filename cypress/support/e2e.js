// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Hide API (XHR / fetch) calls from Cypress Command Log
Cypress.on('log:added', (log) => {
  if (['xhr', 'fetch'].includes(log.displayName)) {
    // Stop them from showing up in the left-side command log
    const index = Cypress.runner?.getLogIndex?.(log.id);
    if (index !== undefined) {
      Cypress.runner.logs.splice(index, 1);
    }
  }
});