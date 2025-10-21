#!/usr/bin/env node

/**
 * Simple test script for html-to-image-cli
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('Running html-to-image-cli tests...\n');

const cliPath = path.join(__dirname, '..', 'bin', 'cli.js');
const examplePath = path.join(__dirname, '..', 'examples', 'demo.html');

try {
  // Test 1: Basic conversion
  console.log('Test 1: Basic conversion');
  execSync(`node ${cliPath} ${examplePath} -o test-output.png`, { stdio: 'inherit' });

  if (fs.existsSync('test-output.png')) {
    console.log('✓ Test 1 passed: Basic conversion successful\n');
    fs.unlinkSync('test-output.png');
  } else {
    throw new Error('Output file not created');
  }

  // Test 2: Element selector
  console.log('Test 2: Element selector');
  execSync(`node ${cliPath} ${examplePath} -s "#my-div" -o test-element.png`, { stdio: 'inherit' });

  if (fs.existsSync('test-element.png')) {
    console.log('✓ Test 2 passed: Element selector successful\n');
    fs.unlinkSync('test-element.png');
  } else {
    throw new Error('Output file not created');
  }

  console.log('All tests passed! ✓');
} catch (error) {
  console.error('Test failed:', error.message);
  process.exit(1);
}
