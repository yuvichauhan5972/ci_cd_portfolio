document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("welcomeBtn");
    const message = document.getElementById("message");

    button.addEventListener("click", function () {
        message.textContent = "Welcome! My website is working successfully.";
    });
});
