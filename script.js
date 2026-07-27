document.addEventListener("DOMContentLoaded", () => {
    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const menuLinks = document.querySelectorAll('a[href^="#"]');

    menuLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    const navigation = document.querySelector("nav");

    window.addEventListener("scroll", () => {
        if (!navigation) {
            return;
        }

        if (window.scrollY > 50) {
            navigation.classList.add("scrolled");
        } else {
            navigation.classList.remove("scrolled");
        }
    });
});