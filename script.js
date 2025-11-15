// Dynamic Greetings
let hour = new Date().getHours();
let greet = document.getElementById("greeting");

if (hour < 12) greet.innerHTML = "Good Morning, Visitors!";
else if (hour < 18) greet.innerHTML = "Good Afternoon!";
else greet.innerHTML = "Good Evening!";

// Dark/Light Mode Toggle
document.getElementById("modeBtn").onclick = function () {
    document.body.classList.toggle("dark");
};

document.body.classList.add("light");


// Show/Hide Project Details
function toggleDetails(element) {
    let details = element.querySelector(".details");
    details.style.display = details.style.display === "block" ? "none" : "block";
}

// Form Validation
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("message").value.trim();

    if (name === "" || email === "" || msg === "") {
        alert("Please fill all fields!");
        return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter a valid email!");
        return false;
    }

    alert("Message Sent!");
    return true;
}

// Animated Skills Bars
window.onload = () => {
    document.querySelectorAll(".bar span").forEach(span => {
        let level = span.getAttribute("data-level");
        span.style.width = level + "%";
    });
};
