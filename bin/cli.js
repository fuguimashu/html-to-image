#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const path = require('path');
const HtmlToImageConverter = require('../src/converter');
const packageJson = require('../package.json');

const program = new Command();

program
  .name('html2img')
  .description('Convert HTML to images (PNG)')
  .version(packageJson.version);

program
  .argument('<input>', 'Input HTML file path or URL')
  .option('-o, --output <path>', 'Output image file path', 'output.png')
  .option('-s, --selector <selector>', 'CSS selector for specific element (e.g., "#my-div", ".container")')
  .option('-w, --width <number>', 'Viewport width in pixels', '1920')
  .option('-h, --height <number>', 'Viewport height in pixels', '1080')
  .option('-f, --full-page', 'Capture full page screenshot', false)
  .action(async (input, options) => {
    try {
      console.log(chalk.blue('Starting HTML to image conversion...'));
      console.log(chalk.gray(`Input: ${input}`));
      console.log(chalk.gray(`Output: ${options.output}`));

      if (options.selector) {
        console.log(chalk.gray(`Selector: ${options.selector}`));
      }

      const converter = new HtmlToImageConverter();

      await converter.convertToPng({
        input,
        output: path.resolve(options.output),
        selector: options.selector,
        width: parseInt(options.width),
        height: parseInt(options.height),
        fullPage: options.fullPage
      });

      console.log(chalk.green('✓ Conversion completed successfully!'));
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Add examples to help
program.on('--help', () => {
  console.log('');
  console.log('Examples:');
  console.log('  $ html2img index.html');
  console.log('  $ html2img index.html -o screenshot.png');
  console.log('  $ html2img index.html -s "#my-div" -o element.png');
  console.log('  $ html2img https://example.com -o page.png');
  console.log('  $ html2img index.html -f -o fullpage.png');
  console.log('  $ html2img index.html -w 1280 -h 720 -o custom-size.png');
});

program.parse();
