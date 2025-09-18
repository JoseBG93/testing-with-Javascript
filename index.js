/* eslint-disable prefer-const */
// Main entry point for your JavaScript learning environment
console.log('¡Bienvenido a tu entorno de aprendizaje de JavaScript! 🚀');
console.log('Welcome to your JavaScript learning environment! 🚀');

// Example: Basic variable declarations
const greeting = 'Hola Mundo';
let const_counter = 0;
let oldStyleVariable = 'This is var (avoid using it)';

console.log('\n--- Variables ---');
console.log('Const greeting:', greeting);
console.log('Let counter:', const_counter);
console.log('Var example:', oldStyleVariable);

// Example: Basic function
function welcomeMessage(name) {
  return `¡Hola ${name}! Ready to learn JavaScript?`;
}

console.log('\n--- Functions ---');
console.log(welcomeMessage('José'));

// Example: Arrow function (ES6)
const add = (a, b) => a + b;
console.log('Arrow function example - 5 + 3 =', add(5, 3));

// Run this file with: npm start or node index.js
