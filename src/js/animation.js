// Animation Module
export function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with fade-in animation
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card, .partner-logo');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Parallax scroll effect
export function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrollPosition = window.scrollY;
            const elementOffset = element.offsetTop;
            const distance = scrollPosition - elementOffset;
            const speed = element.getAttribute('data-parallax') || 0.5;

            element.style.transform = `translateY(${distance * speed}px)`;
        });
    });
}

// Hover effects
export function initHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .testimonial-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Scroll reveal animation
export function initScrollReveal() {
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .stat-item');

    const revealElement = (element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('reveal');
        }
    };

    window.addEventListener('scroll', () => {
        elements.forEach(element => {
            revealElement(element);
        });
    });
}

// Smooth scroll behavior
export function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add CSS styles for animations
export function injectAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .fade-in {
      animation: fadeInUp 0.6s ease forwards;
    }

    .reveal {
      animation: slideIn 0.8s ease forwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `;
    document.head.appendChild(style);
}

// Combined initialization
export function initAllAnimations() {
    injectAnimationStyles();
    initAnimations();
    initParallax();
    initHoverEffects();
    initScrollReveal();
    initSmoothScroll();
}