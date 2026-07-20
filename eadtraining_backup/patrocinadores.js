document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".patrocinadores-section");

    if (section) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => { // ↑ retraso extra antes de activar
                        section.classList.add("visible");
                    }, 500); // puedes poner 1000-2000 ms para más delay
                }
            });
        }, { threshold: 0.1 });

        observer.observe(section);
    }
});
