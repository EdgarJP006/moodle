document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".pfc-slide");
    const prevBtn = document.querySelector(".pfc-prev");
    const nextBtn = document.querySelector(".pfc-next");

    let currentSlide = 0;

    slides.forEach((s, index) => {
        s.classList.remove("active");
        if (index === 0) {
            s.classList.add("active");
        }
    });

    const wrapper = document.getElementById("pfc-slider-wrapper");
    if (wrapper) {
        wrapper.classList.add("visible");
    }

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            showSlide(currentSlide - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            showSlide(currentSlide + 1);
        });
    }

});