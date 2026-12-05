const common = {
  require: [
    'support/**/*.js',
    'tests/step_definitions/**/*.js',
  ],
  paths: ['tests/features/**/*.feature'],
  format: [
    'progress',
    'json:reports/cucumber-report.json',
    'html:reports/cucumber-report.html',
  ],
  publishQuiet: true,
};

module.exports = {
  default: {
    ...common,
    worldParameters: {
      browserName: 'chromium',
      headless: true,
    },
  },
  chromium: {
    ...common,
    worldParameters: {
      browserName: 'chromium',
      headless: true,
    },
  },
  'chromium-headed': {
    ...common,
    worldParameters: {
      browserName: 'chromium',
      headless: false,
    },
  },
};
