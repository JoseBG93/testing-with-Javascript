/* eslint-disable prefer-const */
// JavaScript Basics: Variables and Data Types
// Conceptos básicos: Variables y tipos de datos

console.log('=== VARIABLES AND DATA TYPES ===\n');

// 1. Variable Declarations (Declaraciones de variables)
console.log('1. VARIABLE DECLARATIONS:');

// const - cannot be reassigned (no se puede reasignar)
const PI = 3.14159;
console.log('const PI =', PI);

// let - can be reassigned, block-scoped (se puede reasignar, ámbito de bloque)
let age = 25;
console.log('let age =', age);
age = 26; // This is allowed
console.log('age after change =', age);

// var - avoid using (evitar usar) - function-scoped, can cause issues
let oldVariable = 'I am old style';
console.log('var oldVariable =', oldVariable);

console.log('\n2. DATA TYPES:');

// Primitive types (Tipos primitivos)
const myString = 'Hello World';
const myNumber = 42;
const myBoolean = true;
const myNull = null;
const myUndefined = undefined;
const mySymbol = Symbol('unique');
const myBigInt = 123n;

console.log('String:', myString, '- Type:', typeof myString);
console.log('Number:', myNumber, '- Type:', typeof myNumber);
console.log('Boolean:', myBoolean, '- Type:', typeof myBoolean);
console.log('Null:', myNull, '- Type:', typeof myNull); // Note: this returns 'object' (JavaScript quirk)
console.log('Undefined:', myUndefined, '- Type:', typeof myUndefined);
console.log('Symbol:', mySymbol, '- Type:', typeof mySymbol);
console.log('BigInt:', myBigInt, '- Type:', typeof myBigInt);

// Reference types (Tipos de referencia)
const myArray = [1, 2, 3, 'four'];
const myObject = { name: 'José', city: 'Alfafar' };
const myFunction = function() { return 'I am a function'; };

console.log('\nArray:', myArray, '- Type:', typeof myArray);
console.log('Object:', myObject, '- Type:', typeof myObject);
console.log('Function:', myFunction, '- Type:', typeof myFunction);

console.log('\n3. TYPE CONVERSION EXAMPLES:');

// String to Number
const stringNumber = '123';
const convertedNumber = Number(stringNumber);
console.log(`"${stringNumber}" converted to number:`, convertedNumber, typeof convertedNumber);

// Number to String
const numberValue = 456;
const convertedString = String(numberValue);
console.log(`${numberValue} converted to string:`, `"${convertedString}"`, typeof convertedString);

// Boolean conversion
console.log('Boolean(1):', Boolean(1));
console.log('Boolean(0):', Boolean(0));
console.log('Boolean(""):', Boolean(''));
console.log('Boolean("hello"):', Boolean('hello'));

// Practice exercise: Try modifying these variables and run the file again!
