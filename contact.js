document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const alertBox = document.getElementById("contactAlert");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const data = {
            name: document.getElementById("contactName").value,
            email: document.getElementById("contactEmail").value,
            message: document.getElementById("contactMessage").value,
            date: new Date().toLocaleDateString()
        };

        // Store messages so the administrator page can display them
        let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
        messages.push(data);
        localStorage.setItem("contactMessages", JSON.stringify(messages));

        alertBox.textContent = "Thank you! Your message has been sent successfully.";
        alertBox.className = "alert success";
        form.reset();
    });
});