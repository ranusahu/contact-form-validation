document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Form ko submit hone se rokna

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let errors = document.querySelectorAll(".error");
    let isValid = true;

    // Sab errors clear karna
    errors.forEach(err => err.textContent = "");

    // Name validation
    if (name === "") {
        errors[0].textContent = "Name is required";
        isValid = false;
    }

    // Email validation with regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        errors[1].textContent = "Email is required";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        errors[1].textContent = "Invalid email format";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        errors[2].textContent = "Message is required";
        isValid = false;
    }

    // Success message
    let successMsg = document.getElementById("success");
    if (isValid) {
        successMsg.textContent = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    } else {
        successMsg.textContent = "";
    }
});
