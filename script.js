welcomeMessage() ;

// function to prompt user for their name add display  a welcome message 
function welcomeMessage() {
    // prompt the user to enter their name 
    let userName = prompt("Please enter Name:");

    //if the user did not enter a name, deafult to "Guest"
    if (userName === '' || userName === null){
        userName = "Guest";
    }
    //update the welcome message on the webpage
    document.getElementById("welcome-speech").innerHTML = "Welcome, " + userName + "!";
}

// Function to validate the message form ( to be implemendted )
function validateForm() {
}