// Array Methods

const numbers = [1, 2, 3, 4, 5];

// forEach
numbers.forEach((number) => {
    console.log(number); // This will log each number in the array.
});

// map
const squaredNumbers = numbers.map((number) => number * number);
console.log(squaredNumbers); // This will log (1, 4 ,9 ,16 ,25)

// filter
const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log(evenNumbers); // This will log (2.4)

// find

const lessThanTwoNumber = numbers.find((number) => number < 2);
console.log(lessThanTwoNumber); // This will log 1, the first number less than 2 in the array.