// Exercise 2 - Types, Classes and Objects
var Customer = /** @class */ (function () {
    function Customer() {
    }
    Customer.prototype.greeter = function () {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    };
    return Customer;
}());
// Create an instance of the Customer class
var customer = new Customer();
customer.firstName = "John";
customer.lastName = "Doe";
// Call the greeter method
customer.greeter();
