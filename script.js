/* A4 Portfolio Website - JavaScript
   This file controls the newsletter popup page and form validation. */

// Opens the newsletter form in a new browser tab or window from Javascriptpage.html.
function openSignupForm() {
    window.open('signup.html', '_blank');
}

// Displays the assignment-required welcome alert when the signup page loads.
function showWelcomeMessage() {
    alert('Welcome to the FutureMind Academy Ltd. - Newsletter Signup');
}

// Validates that first name and last name are not empty before form submission.
function validateSignupForm() {
    var firstName = document.getElementById('firstName').value.trim();
    var lastName = document.getElementById('lastName').value.trim();

    if (firstName === '') {
        alert('Please enter your First Name before submitting the form.');
        return false;
    }

    if (lastName === '') {
        alert('Please enter your Last Name before submitting the form.');
        return false;
    }

    alert('Thank you for signing up to the FutureMind Academy newsletter.');
    return true;
}
