
// TASK 1 - Annual Membership Cost

const tierOptions = document.querySelectorAll('input[name="tier"]');

const annualCostMessage = document.createElement("p");
annualCostMessage.id = "annual-cost-message";

tierOptions[0].closest("fieldset").after(annualCostMessage);

function updateAnnualCost() {
    const selectedTier = document.querySelector('input[name="tier"]:checked');

    if (selectedTier) {
        const monthlyPrice = Number(selectedTier.dataset.monthly);
        const annualPrice = monthlyPrice * 12;

        annualCostMessage.textContent =
            "Annual membership cost: $" + annualPrice + "/year";
    }
}

tierOptions.forEach(function (tier) {
    tier.addEventListener("change", updateAnnualCost);
});

updateAnnualCost();


// TASK 2 - Show and Hide Password

const passwordInput = document.getElementById("password");

const showPasswordCheckbox = document.createElement("input");
showPasswordCheckbox.type = "checkbox";
showPasswordCheckbox.id = "show-password-checkbox";

const showPasswordLabel = document.createElement("label");
showPasswordLabel.htmlFor = "show-password-checkbox";
showPasswordLabel.textContent = "Show password";

const passwordToggle = document.createElement("div");

passwordToggle.appendChild(showPasswordCheckbox);
passwordToggle.appendChild(showPasswordLabel);

passwordInput.after(passwordToggle);

showPasswordCheckbox.addEventListener("change", function () {
    if (showPasswordCheckbox.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});


// TASK 3 - Character Counter

const comments = document.getElementById("comments");

const charCounter = document.createElement("p");
charCounter.id = "char-counter";

comments.after(charCounter);

function updateCharCounter() {
    charCounter.textContent =
        comments.value.length + " characters";
}

comments.addEventListener("input", updateCharCounter);

updateCharCounter();


// TASK 4 - Form Validation

const form = document.getElementById("registration-form");

const errorContainer = document.createElement("div");
errorContainer.id = "error-container";
errorContainer.setAttribute("role", "alert");
errorContainer.hidden = true;

form.prepend(errorContainer);

function handleFormSubmit(event) {

    const errors = [];

    const fullName = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value;

    const phone = document.getElementById("phone").value.trim();

    const dob = document.getElementById("dob").value;

    const gender = document.getElementById("gender").value;

    const role = document.getElementById("role").value;

    const terms = document.getElementById("terms").checked;

    if (fullName.length < 2) {
        errors.push("Full name must contain at least 2 characters.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        errors.push("Phone number must contain exactly 10 digits.");
    }

    if (!dob) {
        errors.push("Please enter your date of birth.");
    }

    if (!gender) {
        errors.push("Please select your gender.");
    }

    if (username.length < 4 || username.length > 20) {
        errors.push("Username must be between 4 and 20 characters.");
    }

    if (password.length < 8) {
        errors.push("Password must contain at least 8 characters.");
    }

    if (!role) {
        errors.push("Please select your role.");
    }

    if (!terms) {
        errors.push("You must accept the Terms and Conditions.");
    }

    errorContainer.innerHTML = "";

    if (errors.length > 0) {

        event.preventDefault();

        errorContainer.hidden = false;

        const heading = document.createElement("h2");
        heading.textContent = "Please correct the following errors:";

        errorContainer.appendChild(heading);

        const errorList = document.createElement("ul");

        errors.forEach(function (error) {
            const item = document.createElement("li");
            item.textContent = error;
            errorList.appendChild(item);
        });

        errorContainer.appendChild(errorList);

        errorContainer.scrollIntoView({
            behavior: "smooth"
        });

    } else {
        errorContainer.hidden = true;
    }
}

form.addEventListener("submit", handleFormSubmit);


// Reset Form Feedback

form.addEventListener("reset", function () {

    setTimeout(function () {

        updateAnnualCost();

        updateCharCounter();

        showPasswordCheckbox.checked = false;

        passwordInput.type = "password";

        errorContainer.hidden = true;

        errorContainer.innerHTML = "";

    }, 0);
});
