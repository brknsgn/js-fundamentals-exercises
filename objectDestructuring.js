// Object Destructuring

const object = {
    amount: 100,
    type: "income",
    category: "salary",
    date: "2023-01-01",
    note: "January salary",
}

const {amount,type,category} = object;
console.log(amount); // This will log 100.
console.log(type); // This will log "income".
console.log(category); // This will log "salary".