// YouTube module
const YouTube = {
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // YouTube plan buttons
        const buttons = document.querySelectorAll('.youtube-plan-btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handlePurchase(e.target);
            });
        });
    },

    handlePurchase(button) {
        const card = button.closest('.youtube-plan-card');
        const planName = card.querySelector('h3').textContent;
        const price = card.querySelector('.youtube-plan-price').textContent;
        
        // Determinar cantidad de perfiles según el plan
        let profiles = '1 perfil';
        if (planName.toLowerCase().includes('familiar')) {
            profiles = '4 perfiles';
        } else if (planName.toLowerCase().includes('estudiante')) {
            profiles = '1 perfil';
        }
        
        // Enviar mensaje por WhatsApp
        if (typeof WhatsApp !== 'undefined') {
            WhatsApp.sendPlanMessage('YouTube Premium', planName, price, profiles);
        }
        
        closeModal();
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => YouTube.init());
} else {
    YouTube.init();
}
