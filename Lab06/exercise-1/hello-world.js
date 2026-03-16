// Original version (compiled to JS via: tsc hello-world.ts)
// ES6 version using let, arrow function, and template literals
var greeter = function (first, last) {
    return "Hello, ".concat(first, " ").concat(last, "!");
};
var firstName = "John";
var lastName = "Doe";
console.log(greeter(firstName, lastName));
