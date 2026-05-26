// Select the hamburger icon and the navigation links container
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Toggle the 'active' class on click to open/close the menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Automatically close the mobile menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

// --- Real Estate Hero Slider Logic ---
const sliderContainer = document.querySelector('.re-slider-container');
const slides = document.querySelectorAll('.re-slide');
const prevBtn = document.querySelector('.re-prev-arrow');
const nextBtn = document.querySelector('.re-next-arrow');
const dots = document.querySelectorAll('.re-dot');

let currentIndex = 0;
const totalSlides = slides.length;

// Function to update the slider UI
function updateSlider(index) {
    // Move the container
    sliderContainer.style.transform = `translateX(-${index * 100}%)`;
    
    // Update indicator lines
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

function nextSlide() {
    currentIndex = (currentIndex === totalSlides - 1) ? 0 : currentIndex + 1;
    updateSlider(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex === 0) ? totalSlides - 1 : currentIndex - 1;
    updateSlider(currentIndex);
}

// PC Arrow Clicks
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Indicator Clicks
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider(currentIndex);
    });
});

// Mobile Touch / Swipe Logic
let startX = 0;
let endX = 0;

sliderContainer.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].screenX;
}, {passive: true});

sliderContainer.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].screenX;
    handleSwipe();
}, {passive: true});

function handleSwipe() {
    const threshold = 50; // Minimum distance to count as a swipe
    
    if (startX - endX > threshold) {
        // Swiped Left -> Next Slide
        nextSlide();
    } else if (endX - startX > threshold) {
        // Swiped Right -> Prev Slide
        prevSlide();
    }
}

// --- Scroll Reveal Animation Logic ---
const revealOptions = {
    threshold: 0.15, // Triggers when 15% of the element is in view
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
}, revealOptions);

const revealElements = document.querySelectorAll('.reveal-on-scroll');
revealElements.forEach(element => {
    revealObserver.observe(element);
});