document.addEventListener("DOMContentLoaded", () => {
    const historicalPoints = [
        { year: "2010", title: "Foundational Assembly", desc: "Formed officially under the church presbytery with dedicated pioneering families." },
        { year: "2017", title: "Sanctuary Structural Launch", desc: "Constructed the permanent worship chapel room to hold growing congregational layers." },
        { year: "2026", title: "Complete Digital Census Strategy", desc: "Deployed integrated processing systems to map and log all local family files safely." }
    ];

    const targetOutput = document.getElementById("timelineOutput");
    if (targetOutput) {
        targetOutput.innerHTML = historicalPoints.map(point => `
            <div class="milestone-node">
                <div class="node-year">${point.year}</div>
                <div class="node-title">${point.title}</div>
                <p>${point.desc}</p>
            </div>
        `).join('');
    }
});