import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.spec.tsx'],
    // Real Chromium (not a DOM mock): `indeterminate`, `:indeterminate` and
    // the screenshot assertions need a real browser.
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: 'chromium' }],
      expect: {
        toMatchScreenshot: {
          // One reference per browser, shared across platforms (no platform
          // suffix), matching the previous Playwright setup.
          resolveScreenshotPath: ({ root, testFileDirectory, screenshotDirectory, testFileName, arg, browserName, ext }) =>
            `${root}/${testFileDirectory}/${screenshotDirectory}/${testFileName}/${arg}-${browserName}${ext}`
        }
      }
    },
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      reporter: ['text', 'lcov'],
      reportsDirectory: 'coverage'
    }
  }
});
