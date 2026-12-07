
// Lab Work 11 - Contact Form

const form = document.getElementById("lab11Form");
const submitButton = document.getElementById("submitButton");
const formResults = document.getElementById("formResults");

// Get fields that need validation
const fields = [
    document.getElementById("firstName"),
    document.getElementById("lastName"),
    document.getElementById("email"),
    document.getElementById("address"),
    document.getElementById("rating1"),
    document.getElementById("rating2"),
    document.getElementById("rating3")
];

// Validate one field
function validateField(field) {

    const value = field.value.trim();
    let error = "";

    if (value === "") {
        error = "This field is required.";
    }
    else if (field.id === "firstName" || field.id === "lastName") {
        if (!/^[a-zA-ZÀ-ž\s-]+$/.test(value)) {
            error = "Only letters are allowed.";
        }
    }
    else if (field.id === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Enter a valid email address.";
        }
    }
    else if (field.id.startsWith("rating")) {
        const rating = Number(value);

        if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
            error = "Rating must be a whole number from 1 to 10.";
        }
    }

    // Display error message
    const message = field.nextElementSibling;
    message.textContent = error;

    // Add or remove red border
    field.classList.toggle("invalid-field", error !== "");

    return error === "";
}

// Check all fields
function checkForm() {

    let isValid = true;

    fields.forEach(function(field) {
        if (!validateField(field)) {
            isValid = false;
        }
    });

// Validate phone number
const phone = document.getElementById("phone");
const phoneMessage = phone.nextElementSibling;

const phoneValid = /^\+370 6\d{2} \d{5}$/.test(phone.value);

if (!phoneValid) {
    phoneMessage.textContent = "Enter a valid Lithuanian phone number.";
    phone.classList.add("invalid-field");
    isValid = false;
} else {
    phoneMessage.textContent = "";
    phone.classList.remove("invalid-field");
}
    submitButton.disabled = !isValid;
}

// Validate fields while typing
fields.forEach(function(field) {
    field.addEventListener("input", checkForm);
});
// Format Lithuanian phone number automatically
const phone = document.getElementById("phone");

phone.addEventListener("input", function() {

    let digits = phone.value.replace(/\D/g, "");

    // Remove country code if it was pasted
    if (digits.startsWith("370")) {
        digits = digits.substring(3);
    }

    // Keep only 8 digits
    digits = digits.substring(0, 8);

    // Add formatting
    if (digits.length > 0) {
        phone.value = "+370 " + digits.substring(0, 3);

        if (digits.length > 3) {
            phone.value += " " + digits.substring(3);
        }
    } else {
        phone.value = "";
    }

    checkForm();
});
// Process the form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    checkForm();

    if (submitButton.disabled) {
        return;
    }

    const formData = new FormData(form);
    const userData = Object.fromEntries(formData.entries());

    const rating1 = Number(userData.rating1);
    const rating2 = Number(userData.rating2);
    const rating3 = Number(userData.rating3);

    const averageRating = (rating1 + rating2 + rating3) / 3;

    userData.averageRating = averageRating;

    console.log(userData);

    formResults.innerHTML = "";

    const resultTitle = document.createElement("h4");
    resultTitle.textContent = "Submitted Information";
    formResults.appendChild(resultTitle);

    
const labels = {
    firstName: "First Name: ",
    lastName: "Last Name: ",
    email: "Email: ",
    phone: "Phone Number: ",
    address: "Address: ",
    rating1: "Website Rating: ",
    rating2: "Design Rating: ",
    rating3: "Functionality Rating: ",
    averageRating: "Average Rating: "
};

for (const key in userData) {

    const resultLine = document.createElement("div");
    resultLine.classList.add("result-row");

    const label = document.createElement("span");
    label.textContent = labels[key];

    const value = document.createElement("span");

    if (key === "averageRating") {
        value.textContent = averageRating.toFixed(2) + " / 10";
    } else {
        value.textContent = userData[key];
    }

    resultLine.appendChild(label);
    resultLine.appendChild(value);

    formResults.appendChild(resultLine);
}

});
// Clear all form fields and results
const clearButton = document.getElementById("clearButton");

clearButton.addEventListener("click", function() {

    // Reset all form fields
    form.reset();

    // Remove validation errors
    fields.forEach(function(field) {
        field.classList.remove("invalid-field");
        field.nextElementSibling.textContent = "";
    });

    // Clear phone validation
    const phone = document.getElementById("phone");
    phone.classList.remove("invalid-field");
    phone.nextElementSibling.textContent = "";

    // Clear submitted results
    formResults.innerHTML = "";

    // Disable Submit button again
    submitButton.disabled = true;

});