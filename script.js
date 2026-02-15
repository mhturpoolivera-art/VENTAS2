// Smooth scroll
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

// Platform click handler
let selectedPlatform = '';

document.querySelectorAll('.platform-box, .platform-item').forEach(item => {
    item.addEventListener('click', function() {
        selectedPlatform = this.getAttribute('data-platform');
        showIntro(selectedPlatform);
    });
});

// Show intro animation
function showIntro(platform) {
    const overlay = document.getElementById('intro-overlay');
    const intros = document.querySelectorAll('.intro-animation');
    
    // Hide all intros
    intros.forEach(intro => intro.classList.remove('active'));
    
    // Show overlay
    overlay.classList.add('show');
    
    // Show specific intro
    let introClass = '';
    let duration = 2000; // Default duration
    
    switch(platform) {
        case 'Netflix':
            introClass = 'netflix-intro';
            duration = 4000; // Aumentado por la velocidad más lenta
            break;
        case 'YouTube Premium':
            introClass = 'youtube-intro';
            duration = 2000;
            break;
        case 'Spotify':
            introClass = 'spotify-intro';
            duration = 3000; // Velocidad normal
            break;
    }
    
    const activeIntro = document.querySelector(`.${introClass}`);
    if (activeIntro) {
        activeIntro.classList.add('active');
        
        // Play video if it exists and set playback speed
        const video = activeIntro.querySelector('video');
        if (video) {
            video.currentTime = 0;
            // Solo Netflix en cámara lenta, Spotify velocidad normal
            if (platform === 'Netflix') {
                video.playbackRate = 0.75;
            } else {
                video.playbackRate = 1.0;
            }
            video.play();
        }
    }
    
    // Hide intro and show modal after duration
    setTimeout(() => {
        overlay.classList.remove('show');
        intros.forEach(intro => intro.classList.remove('active'));
        
        // Pause video if it's playing
        const video = activeIntro?.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
        
        openModal(platform);
    }, duration);
}

// Modal functions
function openModal(platform) {
    console.log('Opening modal for:', platform);
    
    // Si es Netflix, mostrar la página de planes especial
    if (platform === 'Netflix') {
        const netflixPlans = document.getElementById('netflix-plans');
        if (netflixPlans) {
            netflixPlans.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    } else if (platform === 'Spotify') {
        // Mostrar página de planes de Spotify
        const spotifyPlans = document.getElementById('spotify-plans');
        if (spotifyPlans) {
            spotifyPlans.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    } else if (platform === 'YouTube Premium') {
        // Mostrar página de planes de YouTube
        const youtubePlans = document.getElementById('youtube-plans');
        console.log('YouTube plans element:', youtubePlans);
        if (youtubePlans) {
            youtubePlans.classList.add('show');
            document.body.style.overflow = 'hidden';
            console.log('YouTube modal should be visible now');
        } else {
            console.error('YouTube plans element not found!');
        }
    } else {
        // Para otras plataformas, mostrar el modal normal
        const modal = document.getElementById('modal');
        const modalTitle = document.getElementById('modal-title');
        modalTitle.textContent = `${platform} - Elige tu plan`;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    const netflixPlans = document.getElementById('netflix-plans');
    const spotifyPlans = document.getElementById('spotify-plans');
    const youtubePlans = document.getElementById('youtube-plans');
    modal.classList.remove('show');
    netflixPlans.classList.remove('show');
    spotifyPlans.classList.remove('show');
    youtubePlans.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal handlers
document.querySelector('.modal-close').addEventListener('click', closeModal);

document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Modal purchase buttons
document.querySelectorAll('.btn-modal').forEach(button => {
    button.addEventListener('click', function() {
        const type = this.getAttribute('data-type');
        const message = type === 'perfil' 
            ? `¡Perfil Individual de ${selectedPlatform} agregado!`
            : `¡Cuenta Completa de ${selectedPlatform} agregada!`;
        
        showNotification(message);
        closeModal();
    });
});

// Netflix next button
document.querySelector('.netflix-btn-next').addEventListener('click', function() {
    showNotification('¡Plan de Netflix seleccionado! Procesando compra...');
    closeModal();
});

// Spotify get buttons (dual cards)
document.querySelectorAll('.spotify-btn-get').forEach(button => {
    button.addEventListener('click', function() {
        const plan = this.getAttribute('data-plan');
        if (plan === 'individual') {
            showNotification('¡Perfil Individual de Spotify seleccionado! Recibirás tus credenciales (correo y contraseña) pronto.');
        } else if (plan === 'familiar') {
            showNotification('¡Plan Familiar de Spotify seleccionado! Hasta 4 cuentas Premium para tu familia.');
        }
        closeModal();
    });
});

// YouTube plan buttons
document.querySelectorAll('.youtube-plan-btn').forEach(button => {
    button.addEventListener('click', function() {
        const planName = this.closest('.youtube-plan-card').querySelector('h3').textContent;
        showNotification(`¡Plan ${planName} de YouTube Premium seleccionado!`);
        closeModal();
    });
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.platform-item, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Parallax effect on hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Button hover effects
document.querySelectorAll('.btn-primary, .btn-cta, .btn-pricing, .btn-modal').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});
