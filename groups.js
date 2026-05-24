document.addEventListener("DOMContentLoaded", () => {
    const trackingGroups = [
        { title: "Men's Fellowship", schedule: "Every Sunday Post-Worship", brief: "Empowering Christian men to handle domestic guidance, civic leadership, and deep structural tasks within the church layout." },
        { title: "Women's Fellowship", schedule: "Tuesdays sharply at 5:30 PM", brief: "A vibrant network focusing directly on intercessory structures, home management training, and welfare visitations." },
        { title: "Youth Popular Association (YPG)", schedule: "Saturdays exactly at 4:00 PM", brief: "Bringing younger cohorts together to build foundational leadership, entrepreneurial insights, and deep biblical mechanics." },
        { title: "The Sanctuary Choir", schedule: "Thursdays & Saturdays at 6:30 PM", brief: "Directing high-fidelity musical setups to cleanly usher the entire congregation into direct worship spaces." }
    ];

    const boxGrid = document.getElementById("groupsGridInjector");
    if (boxGrid) {
        boxGrid.innerHTML = trackingGroups.map(item => `
            <div class="fellowship-box">
                <h3 class="box-name">${item.title}</h3>
                <span class="box-timeline-stamp">${item.schedule}</span>
                <p>${item.brief}</p>
            </div>
        `).join('');
    }
});