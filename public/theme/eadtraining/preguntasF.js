document.addEventListener("DOMContentLoaded", function() {
    const elements = document.querySelectorAll('.faq-section .animate-up');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach((el, index) => {
        observer.observe(el);
        el.style.transitionDelay = `${index * 0.2}s`; // retraso en cascada
    });
});
