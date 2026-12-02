// console.log(hello);
let hello = "Hello, World!"; // оголошення змінної 
// debugger;
console.log(hello);
alert(hello);
const ab = 2;
// ab = 2;
let o = {name: "Name", lastname: "LastName"};
console.log(o);
const oname = "Name2";
console.log(oname);
console.log(bc);
var bc = 123;

// Завдання 1

console.log(a); // виводиться значення undefined
var a = 10;
// console.log(b); // нічого не виводиться, виникає помилка
let b = 20;
// console.log(c); // нічого не виводиться, виникає помилка
const c = 30;

// Завдання 2

function testScope() {
if (true) {
var x = 5;
let y = 10;
const z = 15;
}
console.log(x); // виводиться значення змінної х = 5
// console.log(y); // нічого не виводиться, виникає помилка
// console.log(z); // нічого не виводиться, виникає помилка
}
testScope();

// Завдання 3

console.log(5 + "5"); // виводиться число 55
console.log("5" - 2); // виводиться цифра 3
console.log(true + false); // виводиться цифра 1
console.log(null + 1); // виводиться цифра 1
console.log(undefined + 1); // NaN
console.log(0 == false); // виводиться значення true
console.log(0 === false); // виводиться значення false

// Завдання 4

const person = {
name: "John",
age: 30
};
person.age = 31;
person.city = "New York";
console.log(person); // {"name": "John", "age": 31, "city": "New York"}
// person = { name: "Alice", age: 25 }; // виникає помилка
Object.freeze(person);
person.name = "Name";
person.age = 25;
console.log(person); // виводяться початкові значення

// Завдання 5

function checkType(value) {
return typeof value;
}
console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"