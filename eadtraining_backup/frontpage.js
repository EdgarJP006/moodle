document.addEventListener("DOMContentLoaded", () => {

  const sliderWrapper = document.getElementById("pfc-slider-wrapper");

  // Mostrar slider solo al hacer scroll
  function showSliderOnScroll() {
    const rect = sliderWrapper.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      sliderWrapper.classList.add("visible");
      window.removeEventListener("scroll", showSliderOnScroll);
    }
  }

  window.addEventListener("scroll", showSliderOnScroll);
  showSliderOnScroll(); // por si ya está visible al cargar

  // Slider con flechas
  let currentSlide = 0;
  const slides = document.querySelectorAll(".pfc-slide");
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    currentSlide = index;
  }

  document.querySelector(".pfc-next").addEventListener("click", () => {
    showSlide((currentSlide + 1) % totalSlides);
  });

  document.querySelector(".pfc-prev").addEventListener("click", () => {
    showSlide((currentSlide - 1 + totalSlides) % totalSlides);
  });

  // Inicializar primera imagen
  showSlide(0);
});

