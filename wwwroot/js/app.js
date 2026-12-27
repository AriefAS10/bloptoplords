// Shared BLOP portal behavior
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const backdrop = document.getElementById("mobileBackdrop");
    if (menuToggle) {
        menuToggle.addEventListener("click", () => document.body.classList.toggle("sidebar-open"));
    }
    if (backdrop) {
        backdrop.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
    }
    document.querySelectorAll(".side-link").forEach(link => {
        const current = window.location.pathname.split("/").pop() || "index.html";
        if (link.getAttribute("href") === current) link.classList.add("active");
    });
});
