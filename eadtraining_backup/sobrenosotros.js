document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".sobre-nosotros-section");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    section.classList.add("visible");
                }
            });
        },
        { threshold: 0.3 }
    );

    observer.observe(section);
});
