document.addEventListener("DOMContentLoaded", async () => {
    const navPlaceholder = document.getElementById("navbar-placeholder");
    if (!navPlaceholder) return;

    try {
        const response = await fetch("./Components/Navbar.html");
        const navbarHtml = await response.text();
        navPlaceholder.innerHTML = navbarHtml;

        const currentPage = document.body.dataset.currentPage;
        const activeTab = document.querySelector(`.tab[data-page="${currentPage}"]`);
        if (activeTab) {
            activeTab.classList.add("active");
        }
    } catch (error) {
        console.error("Error loading navbar:", error);
    }
});