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

        initNavbarScrollBehaviour();
    } catch (error) {
        console.error("Error loading navbar:", error);
    }
});

function initNavbarScrollBehaviour() {
    const mainContent = document.querySelector(".scaffold-content");
    const topBar = document.querySelector(".top-bar");

    if (!mainContent || !topBar) return;

    let lastScrollTop = 0;

    mainContent.addEventListener("scroll", () => {
        let currentScrollTop = mainContent.scrollTop;

        if (currentScrollTop > lastScrollTop && currentScrollTop > 48) {
            topBar.classList.add("nav-hidden");
        } else {
            topBar.classList.remove("nav-hidden");
        }

        lastScrollTop = currentScrollTop;
    });
}