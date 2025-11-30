const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    pageLoadTimeout: 10000, 
    defaultCommandTimeout: 10000, // Optional: Adjust default command timeout
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
