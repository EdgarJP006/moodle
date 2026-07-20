document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("logoTrack");
  const slides = Array.from(track.children);

  // Clona todas las slides para generar el efecto infinito
  slides.forEach(slide => {
    const clone = slide.cloneNode(true);
    track.appendChild(clone);
  });
});
