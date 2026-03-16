// Original version (compiled to JS via: tsc hello-world.ts)
// ES6 version using let, arrow function, and template literals

let greeter = (first: string, last: string): string => {
    return `Hello, ${first} ${last}!`;
};

let firstName = "John";
let lastName = "Doe";

console.log(greeter(firstName, lastName));
