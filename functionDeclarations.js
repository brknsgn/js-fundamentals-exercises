// Function Declarations

// Classic Function
function addNumbers(a, b) {
    return a + b;
}

console.log(addNumbers(5, 10)); // This will log 15.
// Arrow Functions
const multiplyNumbers = (a, b) => a * b;
console.log(multiplyNumbers(5, 10)); // This will log 50.

const myObject2 = {
    name : "Intern",
    showClassic: function() {
        console.log("Classic function: " + this.name); // This will log "Classic function: Intern" because classic functions have their own 'this' context.
    },
    showArrow: () => {
        console.log("Arrow function: " + this.name); // This will log "Arrow function: undefined" because arrow functions do not have their own 'this' context.
    }
};

myObject2.showClassic();
myObject2.showArrow();
