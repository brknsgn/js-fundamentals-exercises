// Variable Declarations
if (true) {
    var oldVariable = "leaked variable";
}
console.log(oldVariable); // This will log "leaked variable" because var is function-scoped, not block-scoped.

let counter = 0;
counter++;

const PI = 3.14159;

const myObject = {name: "John", age: 30};

myObject.name = "Jane"; // This is allowed because we are modifying the property of the object, not reassigning the constant itself.
myObject.age = 31; // This is also allowed for the same reason.
console.log(myObject); // This will log {name: "Jane", age: 31}.