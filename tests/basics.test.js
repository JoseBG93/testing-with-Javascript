/* eslint-disable no-undef */
// Test file for basic JavaScript concepts
// Archivo de pruebas para conceptos básicos de JavaScript

// Example test functions (you'll implement these in exercises)
// Funciones de prueba de ejemplo (las implementarás en los ejercicios)

// Simple test helper function
function testFunction(description, testFn) {
  try {
    const result = testFn();
    if (result) {
      console.log(`✅ ${description}`);
    } else {
      console.log(`❌ ${description}`);
    }
  } catch (error) {
    console.log(`❌ ${description} - Error: ${error.message}`);
  }
}

// Example: Testing a simple add function
function add(a, b) {
  return a + b;
}

// Example: Testing a greeting function
function greet(name) {
  return `Hello, ${name}!`;
}

console.log('=== BASIC TESTS ===\n');

// Run tests
testFunction('add(2, 3) should equal 5', () => add(2, 3) === 5);
testFunction('add(-1, 1) should equal 0', () => add(-1, 1) === 0);
testFunction('greet("José") should return "Hello, José!"', () => greet('José') === 'Hello, José!');

console.log('\n=== JEST TESTS (run with npm test) ===');

// Jest tests (run with: npm test)
describe('Basic JavaScript Functions', () => {
  test('add function should add two numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });

  test('greet function should return proper greeting', () => {
    expect(greet('José')).toBe('Hello, José!');
    expect(greet('World')).toBe('Hello, World!');
  });

  test('data types should be correct', () => {
    expect(typeof 'hello').toBe('string');
    expect(typeof 42).toBe('number');
    expect(typeof true).toBe('boolean');
    expect(typeof undefined).toBe('undefined');
    expect(typeof null).toBe('object'); // JavaScript quirk
  });
});

// Run this file directly with: node tests/basics.test.js
// Or run all tests with: npm test
