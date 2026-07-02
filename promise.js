// Promise

function fetchUserPromise(id) {
    return new Promise((resolve, reject) => {
        console.log("Promise: connecting to database...");
        setTimeout(() => {
            const isSuccessful = true; // Simulate a successful database connection
            if (isSuccessful) {
                const user = { id: id, name: "John Doe" , role: "Intern" }
                resolve(user); // Resolve the promise with the user data

            } else {
                reject("failed to connect to database"); // Reject the promise with an error message
            }
        }, 2000);
    });
}

console.log("Process started.");

fetchUserPromise(102)
.then((data) => {
    console.log("Promise resolved: ", data); // This will log the fetched user data after 2 seconds
})
.catch((error) => {
    console.error("Promise rejected: ", error); // This will log the error message if the promise is rejected
});
console.log("Process ended.");