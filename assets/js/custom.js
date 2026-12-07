
// Lab Work 11 - Contact Form

// Get the form and submit button
const form = document.getElementById("lab11Form");
const submitButton = document.getElementById("submitButton");
const formResults = document.getElementById("formResults");

// Get all required input fields
const inputs = form.querySelectorAll("input[required]");

// Check if all fields are completed correctly
function checkForm() {

    if (form.checkValidity()) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }

}

// Check the form whenever the user changes an input
inputs.forEach(function(input) {
    input.addEventListener("input", checkForm);
});

// Process the form when submitted
form.addEventListener("submit", function(event) {

    // Prevent the page from reloading
    event.preventDefault();

    // Collect all form values
    const formData = new FormData(form);

    // Store values in a JavaScript object
    const userData = Object.fromEntries(formData.entries());

    // Convert ratings to numbers
    const rating1 = Number(userData.rating1);
    const rating2 = Number(userData.rating2);
    const rating3 = Number(userData.rating3);

    // Calculate average rating
    const averageRating = (rating1 + rating2 + rating3) / 3;

    // Add average rating to the object
    userData.averageRating = averageRating;

    // Display object in browser console
    console.log(userData);

    // Display submitted information on the website
    formResults.innerHTML = "";

    const resultTitle = document.createElement("h4");
    resultTitle.textContent = "Submitted Information";
    formResults.appendChild(resultTitle);

    // Display all object values
    for (const key in userData) {

        const resultLine = document.createElement("p");

        if (key === "averageRating") {
            resultLine.textContent =
                "Average rating: " + averageRating.toFixed(2);
        } else {
            resultLine.textContent =
                key + ": " + userData[key];
        }

        formResults.appendChild(resultLine);
    }

});
