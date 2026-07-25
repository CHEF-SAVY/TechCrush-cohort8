// ===== SECTION A: Data Types Practice =====

console.log("--- Task 1: Data Types ---");
// 1. Variables for name (string), age (number), student status (boolean)
let name = "John Doe"; // string
let age = 22; // number
let isStudent = true; // boolean

console.log("typeof name:", typeof name); // "string"
console.log("typeof age:", typeof age); // "number"
console.log("typeof isStudent:", typeof isStudent); // "boolean"

console.log("\n--- Task 2: shoppingList Array ---");
// 2. Array called shoppingList with at least 4 items
let shoppingList = ["Rice", "Milk", "Bread", "Eggs"];

console.log("shoppingList:", shoppingList);
console.log("typeof shoppingList:", typeof shoppingList);
// Note: typeof an array returns "object", NOT "array".
// In JS, arrays are actually a special kind of object.

// ===== SECTION B: Arithmetic Operators =====

console.log("\n--- Task 3: Arithmetic on num1 and num2 ---");
// 3. num1 and num2 - sum, difference, product, quotient
let num1 = 10;
let num2 = 5;

console.log("Sum:", num1 + num2); // 15
console.log("Difference:", num1 - num2); // 5
console.log("Product:", num1 * num2); // 50
console.log("Quotient:", num1 / num2); // 2

console.log("\n--- Task 4: Remainder ---");
// 4. Remainder of 17 divided by 5 (modulo operator %)
console.log("17 % 5 =", 17 % 5); // 2 (5 goes into 17 three times, 2 is left over)

console.log("\n--- Task 5: Price After Discount ---");
// 5. Price after discount
let price = 1500;
let discount = 200;
let finalPrice = price - discount;
console.log("Final price:", finalPrice); // 1300

// ===== SECTION C: Comparison Operators =====

console.log("\n--- Task 6: Comparing a and b ---");
// 6. Comparing a and b
let a = 10;
let b = "10";

console.log("a == b:", a == b); // true  -> loose equality converts types before comparing
console.log("a === b:", a === b); // false -> strict equality checks value AND type
// a is a number and b is a string. == only compares the value after
// converting types, so it says they're "equal". === refuses to convert,
// so it sees a number and a string as different and says false.

console.log("\n--- Task 7: Score Check ---");
// 7. Checking score
let score = 75;
console.log("score >= 50:", score >= 50); // true

// ===== SECTION D: Logical Operators =====

console.log("\n--- Task 8: AND (&&) ---");
// 8. Using && (AND) - ALL conditions must be true
let hasTicket = true;
let hasID = false;

console.log("hasTicket && hasID:", hasTicket && hasID); // false, because hasID is false

console.log("\n--- Task 9: OR (||) ---");
// 9. Using || (OR) - only ONE condition needs to be true
console.log("hasTicket || hasID:", hasTicket || hasID); // true, because hasTicket is true

// ===== SECTION E: Mini Project =====

console.log("\n--- Task 10: Password Check ---");
// 10. Checking password match
let password = "1234";
let correctPassword = "1234";

console.log("password === correctPassword:", password === correctPassword); // true

console.log("\n--- Task 11: Challenge - Affordability Check ---");
// 11. Challenge: Is the item affordable AND is the budget greater than 0?
let budget = 5000;
let itemPrice = 1200;

let canAfford = itemPrice <= budget && budget > 0;
console.log("Can afford:", canAfford); // true
