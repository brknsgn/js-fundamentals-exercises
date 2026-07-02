
// Callback
function fetchData(callback) {
    console.log("Fetching data...");
    setTimeout(() => {
        const data = { id: 1, name: "John Doe" };
        callback(null, data); // Call the callback with the data after 2 seconds
    }, 2000);
}

console.log("Process started.");

fetchData((error, data) => {
    if (error) {
        console.error("Error fetching data:", error);
    } else {
        console.log("Data fetched:", data); // This will log the fetched data after 2 seconds 
    }
});
console.log("Process ended.");
