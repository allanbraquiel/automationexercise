module.exports = {
  numTestsKeptInMemory: 1,
  experimentalMemoryManagement: true,
  e2e: {
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    baseUrl: 'http://automationexercise.com/',
    chromeWebSecurity: false,
    viewportWidth: 1440,
    viewportHeight: 900,
    experimentalRunAllSpecs: true,
    video: true,
    videoCompression: true,
    defaultCommandTimeout: 10000,
    setupNodeEvents(on, config) {
    },
  },
};
