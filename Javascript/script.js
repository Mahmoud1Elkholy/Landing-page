const slider = document.querySelector(".product-slider");
const products = document.querySelectorAll(".product");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
let index = 0;

// Show Slide
function showSlide() {
  slider.style.transform = `translateX(${-index * 270}px)`;
}

// Next / Prev Buttons
nextBtn.addEventListener("click", () => {
  if (index < products.length - 1) index++;
  else index = 0;
  showSlide();
});
prevBtn.addEventListener("click", () => {
  if (index > 0) index--;
  else index = products.length - 1;
  showSlide();
});

// Auto Slide every 3s
setInterval(() => {
  if (index < products.length - 1) index++;
  else index = 0;
  showSlide();
}, 3000);

// Product Animation on Scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

products.forEach(product => observer.observe(product));
