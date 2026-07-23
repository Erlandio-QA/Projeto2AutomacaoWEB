module.exports = {
  default: {
    require: [
      'features/support/**/*.js',
      'features/step_definitions/steps-page-objects.js'
    ],
    format: ['progress-bar', 'html:reports/cucumber-report.html'],
    paths: ['features/**/*.feature']
  },
  simples: {
    require: [
      'features/support/**/*.js',
      'features/step_definitions/steps-simples.js'
    ],
    format: ['progress-bar', 'html:reports/cucumber-report.html'],
    paths: ['features/**/*.feature']
  }
};