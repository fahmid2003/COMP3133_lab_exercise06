// Exercise 4 - main.ts
// Import the Customer module from customer.ts

import { Customer } from "./customer";

// Create an instance of the Customer object using the module
let customer = new Customer("John", "Doe", 30);

// Call the greeter method
customer.greeter();

// Call the GetAge method
customer.GetAge();
