// Union Types - Ek variable multiple types accept kar sakta hai

// Example 1: String ya Number
let userId: string | number;
userId = "12345";  // String allowed
userId = 12345;    // Number bhi allowed
console.log("User ID:", userId);

// Example 2: Multiple types
let value: string | number | boolean;
value = "Hello";   // String
value = 42;        // Number
value = true;      // Boolean
console.log("Value:", value);

// Example 3: Function mein union type
function printId(id: string | number) {
  console.log("ID is:", id);
}

printId("ABC123");
printId(456);

// Example 4: Array mein union types
let mixedArray: (string | number)[] = ["apple", 10, "banana", 20];
console.log("Mixed Array:", mixedArray);

// Example 5: Practical example - Status
type Status = "pending" | "approved" | "rejected";
let orderStatus: Status = "pending";
orderStatus = "approved";
// orderStatus = "cancelled"; // Error! Ye allowed nahi hai

console.log("Order Status:", orderStatus);

