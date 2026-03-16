// Exercise 4 - Modules
// customer.ts is exported as a module

export class Customer {
    private firstName: string;
    private lastName: string;
    private _age: number;

    // Constructor with first name, last name, and age
    constructor(firstName: string, lastName: string, age: number) {
        this.firstName = firstName;
        this.lastName = lastName;
        this._age = age;
    }

    greeter() {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    }

    // Returns and logs the age of the customer
    GetAge(): number {
        console.log("Customer Age: " + this._age);
        return this._age;
    }
}
