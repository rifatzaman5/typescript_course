// Any Type - Koi bhi type accept karta hai (TypeScript ki type checking skip ho jati hai)

// Example 1: Basic any type
let data: any;
data = "Hello World";     // String
data = 42;                // Number
data = true;              // Boolean
data = { name: "John" };  // Object
data = [1, 2, 3];         // Array
console.log("Data:", data);

// Example 2: Any array
let items: any[] = ["apple", 10, true, { id: 1 }];
console.log("Items:", items);

// Example 3: Function with any
function processData(value: any) {
  console.log("Processing:", value);
  // Koi bhi operation kar sakte hain, lekin careful rahein!
}

processData("String");
processData(123);
processData([1, 2, 3]);

// Example 4: Object with any
let user: any = {
  name: "Ali",
  age: 25,
  isActive: true
};

// Koi bhi property add kar sakte hain
user.email = "ali@example.com";
user.salary = 50000;
console.log("User:", user);

// ⚠️ Warning: Any type use karte waqt careful rahein
// TypeScript ki type safety ka fayda nahi milega
// Better hai ki specific types ya union types use karein

