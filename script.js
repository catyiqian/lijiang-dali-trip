// Collapsible functionality
document.querySelectorAll('.collapsible-toggle').forEach(button => {
    button.addEventListener('click', () => {
        const collapsible = button.closest('.collapsible');
        collapsible.classList.toggle('open');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Save checklist state to localStorage
const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');

// Load saved state
checkboxes.forEach(checkbox => {
    const savedState = localStorage.getItem(checkbox.id);
    if (savedState === 'true') {
        checkbox.checked = true;
    }
});

// Save state on change
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});

// Add intersection observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.animationPlayState = 'paused';
    observer.observe(item);
});

// Add parallax effect to hero
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Add hover sound effect (optional - visual feedback)
document.querySelectorAll('.timeline-content, .budget-item, .dest-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
});

// Countdown to trip start
function updateCountdown() {
    const tripStart = new Date('2024-12-31T09:10:00');
    const now = new Date();
    const diff = tripStart - now;
    
    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        console.log(`🎉 距离出发还有 ${days} 天 ${hours} 小时 ${minutes} 分钟`);
    }
}

updateCountdown();
setInterval(updateCountdown, 60000); // Update every minute
