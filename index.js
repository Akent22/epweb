document.addEventListener("DOMContentLoaded", () => {
    const announcements = [
        "Welcome to our virtual portal! Ensure you fill the Member Census form to update church files.",
        "The Women's and Men's fellowships will host joint counseling clinics this coming Saturday.",
        "Mid-week prophetic intercession services continue this Wednesday sharply at 6:00 PM."
    ];

    const noticeElement = document.getElementById("noticeText");
    if (noticeElement) {
        // Automatically selects a rotation alert to keep layout dynamic on reload
        const pickedAlert = announcements[Math.floor(Math.random() * announcements.length)];
        noticeElement.textContent = pickedAlert;
    }
});