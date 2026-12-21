const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you for contacting Kyan Cafe!");
        form.reset();
    });
}