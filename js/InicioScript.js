const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

hamburger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const indicatorsContainer = document.querySelector('.indicators');

let autoplay; // variable para el intervalo

// Crear indicadores dinámicos
slides.forEach((_, index) => {
  const dot = document.createElement('div');
  if (index === 0) dot.classList.add('active');
  indicatorsContainer.appendChild(dot);

  dot.addEventListener('click', () => {
    showSlide(index);
    resetAutoplay(); // reinicia autoplay al usar indicadores
  });
});

const indicators = document.querySelectorAll('.indicators div');

// Función para mostrar slide
function showSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  indicators.forEach(dot => dot.classList.remove('active'));
  indicators[index].classList.add('active');

  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');

  currentSlide = index;
}

// Botones prev/next con reinicio de autoplay
prevBtn.addEventListener('click', () => {
  showSlide(currentSlide - 1);
  resetAutoplay();
});

nextBtn.addEventListener('click', () => {
  showSlide(currentSlide + 1);
  resetAutoplay();
});

// Función para iniciar autoplay
function startAutoplay() {
  autoplay = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

// Función para reiniciar autoplay
function resetAutoplay() {
  clearInterval(autoplay);
  startAutoplay();
}

// Inicializar
showSlide(0);
startAutoplay();

// ==== Animaciones de aparición (galería + sobre nosotros) ====
const faders = document.querySelectorAll(
  '.gallery-img, .gallery-text, .fade-element'
);

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Esperar a que cargue la página
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  // Espera 1.5 segundos y luego oculta el preloader
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 1500);
});



