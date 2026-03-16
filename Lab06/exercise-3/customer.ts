// Exercise 3 - Access Modifiers and Constructors

class Customer {
    private firstName: string;
    private lastName: string;

    // Constructor takes two parameters and sets properties using 'this'
    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    greeter() {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    }
}

// Create an instance passing first and last name via the constructor
let customer = new Customer("John", "Doe");

// Call the greeter method
customer.greeter();
