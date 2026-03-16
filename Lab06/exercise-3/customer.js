// Exercise 3 - Access Modifiers and Constructors
var Customer = /** @class */ (function () {
    // Constructor takes two parameters and sets properties using 'this'
    function Customer(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    Customer.prototype.greeter = function () {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    };
    return Customer;
}());
// Create an instance passing first and last name via the constructor
var customer = new Customer("John", "Doe");
// Call the greeter method
customer.greeter();
