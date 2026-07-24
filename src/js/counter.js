// Counter Animation Module
export function initCounter() {
    const counters = document.querySelectorAll('.stat-number');
    let hasRun = false;

    // Intersection Observer for counter animation on scroll
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasRun) {
                hasRun = true;
                counters.forEach(counter => {
                    animateCounter(counter);
                });
            }
        });
    }, observerOptions);

    // Find statistics section and observe it
    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Alternative counter with easing
export function animateCounterWithEasing(element, duration = 2000) {
    const target = parseInt(element.getAttribute('data-count'));
    const start = 0;
    const startTime = performance.now();

    function easeOutQuad(t) {
        return 1 - (1 - t) * (1 - t);
    }

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuad(progress);
        const current = Math.floor(start + (target - start) * eased);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Testimonials slider counter
export function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const cards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    if (!dots.length) return;

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });

    function updateSlider() {
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Optional: scroll to selected card
        if (cards[currentIndex]) {
            cards[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    // Auto-advance slider
    setInterval(() => {
        currentIndex = (currentIndex + 1) % dots.length;
        updateSlider();
    }, 5000);
}