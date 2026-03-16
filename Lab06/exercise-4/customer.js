"use strict";
// Exercise 4 - Modules
// customer.ts is exported as a module
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
var Customer = /** @class */ (function () {
    // Constructor with first name, last name, and age
    function Customer(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this._age = age;
    }
    Customer.prototype.greeter = function () {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    };
    // Returns and logs the age of the customer
    Customer.prototype.GetAge = function () {
        console.log("Customer Age: " + this._age);
        return this._age;
    };
    return Customer;
}());
exports.Customer = Customer;
