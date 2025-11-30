const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    pageLoadTimeout: 120000, // Increase to 2 minutes (120000ms)
    defaultCommandTimeout: 10000, // Optional: Adjust default command timeout
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
