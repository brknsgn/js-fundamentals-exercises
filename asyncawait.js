// async/await 

function fetchUserData(id) {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve({ id: id, name: "John Doe" , role : "Intern" });
        }, 2000);
    }   );
}
async function startProcess() {
    console.log("Process starting.");

    try {
        const userData = await fetchUserData(102);
        console.log("Async/Await: User data fetched: ", userData);
    } catch (error) {
        console.error("Async/Await: Error fetching user data: ", error);
    }

    console.log ("Process ended.");
}

startProcess();