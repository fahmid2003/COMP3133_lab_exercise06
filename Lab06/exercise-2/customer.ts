// Exercise 2 - Types, Classes and Objects

class Customer {
    firstName: string;
    lastName: string;

    greeter() {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    }
}

// Create an instance of the Customer class
let customer = new Customer();
customer.firstName = "John";
customer.lastName = "Doe";

// Call the greeter method
customer.greeter();
