const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

/**
 * HTML to Image Converter
 */
class HtmlToImageConverter {
  constructor(options = {}) {
    this.options = {
      headless: true,
      ...options
    };
  }

  /**
   * Convert HTML to PNG
   * @param {Object} params - Conversion parameters
   * @param {string} params.input - Input HTML file path or URL
   * @param {string} params.output - Output PNG file path
   * @param {string} params.selector - CSS selector for specific element (optional)
   * @param {number} params.width - Viewport width (optional, default: 1920)
   * @param {number} params.height - Viewport height (optional, default: 1080)
   * @param {boolean} params.fullPage - Capture full page (optional, default: false)
   * @returns {Promise<void>}
   */
  async convertToPng(params) {
    const {
      input,
      output,
      selector = null,
      width = 1920,
      height = 1080,
      fullPage = false
    } = params;

    let browser;
    try {
      // Launch browser
      browser = await chromium.launch({
        headless: this.options.headless
      });

      const context = await browser.newContext({
        viewport: { width, height }
      });

      const page = await context.newPage();

      // Load HTML
      await this.loadHtml(page, input);

      // Wait for page to be fully loaded
      try {
        await page.waitForLoadState('networkidle', { timeout: 5000 });
      } catch (e) {
        // Continue even if network idle timeout
      }

      // Take screenshot
      let screenshotOptions = {
        path: output,
        type: 'png'
      };

      if (selector) {
        // Screenshot specific element
        const element = await page.locator(selector).first();
        const elementCount = await page.locator(selector).count();

        if (elementCount === 0) {
          throw new Error(`Element with selector "${selector}" not found`);
        }

        await element.screenshot(screenshotOptions);
      } else {
        // Screenshot full page or viewport
        screenshotOptions.fullPage = fullPage;
        await page.screenshot(screenshotOptions);
      }

      console.log(`✓ Screenshot saved to: ${output}`);
    } catch (error) {
      throw new Error(`Conversion failed: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  /**
   * Load HTML from file or URL
   * @param {Object} page - Playwright page object
   * @param {string} input - File path or URL
   */
  async loadHtml(page, input) {
    // Check if input is a URL
    if (input.startsWith('http://') || input.startsWith('https://')) {
      await page.goto(input, { waitUntil: 'networkidle' });
    } else {
      // Load from file
      const htmlPath = path.resolve(input);

      // Check if file exists
      try {
        await fs.access(htmlPath);
      } catch (error) {
        throw new Error(`File not found: ${htmlPath}`);
      }

      // Convert file path to file:// URL for proper resource loading
      const fileUrl = `file://${htmlPath}`;
      await page.goto(fileUrl, { waitUntil: 'networkidle' });
    }
  }
}

module.exports = HtmlToImageConverter;
