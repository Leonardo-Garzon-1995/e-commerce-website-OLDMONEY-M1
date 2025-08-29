
// Function to animate the slider
let currentX = 0;

function animate() {
    const slidesContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const slideCount = slides.length;

    // only update if visible
    if (!slidesContainer.classList.contains('hidden')) {
        const speed = 0.5; // pixels per frame
        currentX -= speed;
        if (currentX <= -100 * slideCount) {
            currentX = 0; // reset to loop
        }
        slidesContainer.style.transform = `translateX(${currentX}%)`;
    }
    requestAnimationFrame(animate);
}

// Start the animation
animate();

const cardContainer = document.querySelector('.card-container');
const cards = document.querySelectorAll('.product-card');

// add event listener to scroll to next/previous card
cardContainer.addEventListener('scroll', () => {
    const currentCard = cards[cardContainer.scrollLeft / cardContainer.clientWidth];
  // do something with the current card, e.g. add a class to highlight it
    currentCard.classList.add('highlight');
});

// add buttons to scroll to next/previous card
const nextButton = document.querySelector('.scroll-btn.right-btn');
const prevButton = document.querySelector('.scroll-btn.left-btn');

nextButton.addEventListener('click', () => {
    cardContainer.scrollBy({ left: cardContainer.clientWidth, behavior: 'smooth' });
});

prevButton.addEventListener('click', () => {
    cardContainer.scrollBy({ left: -cardContainer.clientWidth, behavior: 'smooth' });
});

