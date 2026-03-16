"use strict";
// Exercise 4 - main.ts
// Import the Customer module from customer.ts
Object.defineProperty(exports, "__esModule", { value: true });
var customer_1 = require("./customer");
// Create an instance of the Customer object using the module
var customer = new customer_1.Customer("John", "Doe", 30);
// Call the greeter method
customer.greeter();
// Call the GetAge method
customer.GetAge();
