// Main application logic
const App = {
    selectedPlatform: '',

    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Platform click handlers
        document.querySelectorAll('.platform-box, .platform-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectedPlatform = e.currentTarget.getAttribute('data-platform');
                this.showIntro(this.selectedPlatform);
            });
        });

        // Modal close handlers
        this.bindModalCloseEvents();

        // Smooth scroll
        this.initSmoothScroll();
    },

    bindModalCloseEvents() {
        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', () => closeModal());
        }

        const modal = document.getElementById('modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        });

        // Modal purchase buttons
        document.querySelectorAll('.btn-modal').forEach(button => {
            button.addEventListener('click', (e) => {
                const type = e.target.getAttribute('data-type');
                const message = type === 'perfil' 
                    ? `¡Perfil Individual de ${this.selectedPlatform} agregado!`
                    : `¡Cuenta Completa de ${this.selectedPlatform} agregada!`;
                
                showNotification(message);
                closeModal();
            });
        });
    },

    initSmoothScroll() {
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
    },

    showIntro(platform) {
        const overlay = document.getElementById('intro-overlay');
        const intros = document.querySelectorAll('.intro-animation');
        
        // Hide all intros
        intros.forEach(intro => intro.classList.remove('active'));
        
        // Show overlay
        overlay.classList.add('show');
        
        // Show specific intro
        let introClass = '';
        let duration = 2000;
        
        switch(platform) {
            case 'Netflix':
                introClass = 'netflix-intro';
                duration = 4000;
                break;
            case 'YouTube Premium':
                introClass = 'youtube-intro';
                duration = 2000;
                break;
            case 'Spotify':
                introClass = 'spotify-intro';
                duration = 3000;
                break;
            case 'Crunchyroll':
                introClass = 'crunchyroll-intro';
                duration = 3000;
                break;
        }
        
        const activeIntro = document.querySelector(`.${introClass}`);
        if (activeIntro) {
            activeIntro.classList.add('active');
            
            // Play video if it exists and set playback speed
            const video = activeIntro.querySelector('video');
            if (video) {
                video.currentTime = 0;
                video.playbackRate = platform === 'Netflix' ? 0.75 : 1.0;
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
            
            this.openModal(platform);
        }, duration);
    },

    openModal(platform) {
        console.log('Opening modal for:', platform);
        
        if (platform === 'Netflix') {
            const netflixPlans = document.getElementById('netflix-plans');
            if (netflixPlans) {
                netflixPlans.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        } else if (platform === 'Spotify') {
            const spotifyPlans = document.getElementById('spotify-plans');
            if (spotifyPlans) {
                spotifyPlans.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        } else if (platform === 'YouTube Premium') {
            const youtubePlans = document.getElementById('youtube-plans');
            console.log('YouTube plans element:', youtubePlans);
            if (youtubePlans) {
                youtubePlans.classList.add('show');
                document.body.style.overflow = 'hidden';
                console.log('YouTube modal should be visible now');
            } else {
                console.error('YouTube plans element not found!');
            }
        } else if (platform === 'Crunchyroll') {
            const crunchyrollPlans = document.getElementById('crunchyroll-plans');
            if (crunchyrollPlans) {
                crunchyrollPlans.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        } else {
            const modal = document.getElementById('modal');
            const modalTitle = document.getElementById('modal-title');
            if (modal && modalTitle) {
                modalTitle.textContent = `${platform} - Elige tu plan`;
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        }
    }
};

// Global functions
function closeModal() {
    const modal = document.getElementById('modal');
    const netflixPlans = document.getElementById('netflix-plans');
    const spotifyPlans = document.getElementById('spotify-plans');
    const youtubePlans = document.getElementById('youtube-plans');
    const crunchyrollPlans = document.getElementById('crunchyroll-plans');
    
    if (modal) modal.classList.remove('show');
    if (netflixPlans) netflixPlans.classList.remove('show');
    if (spotifyPlans) spotifyPlans.classList.remove('show');
    if (youtubePlans) youtubePlans.classList.remove('show');
    if (crunchyrollPlans) crunchyrollPlans.classList.remove('show');
    
    document.body.style.overflow = 'auto';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #1DB954;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 100000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}
