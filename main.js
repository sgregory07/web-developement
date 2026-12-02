// Task 2: Check that the message has at least 10 characters.
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");


// week 12 Use JavaScript to check for at least 10 characters after trimming spaces.
    if (message.length < 10) {
        feedback.textContent = "Please enter at least 10 characters.";
    } else {
        feedback.textContent = "Message check passed. This practice form does not send messages.";
    }
});