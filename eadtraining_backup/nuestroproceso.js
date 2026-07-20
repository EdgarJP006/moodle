document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".fade-up.animate-float");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.3 });

    cards.forEach(card => observer.observe(card));
});
