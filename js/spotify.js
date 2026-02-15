// Spotify module
const Spotify = {
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Spotify get buttons (dual cards)
        const buttons = document.querySelectorAll('.spotify-btn-get');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handlePurchase(e.target);
            });
        });
    },

    handlePurchase(button) {
        const plan = button.getAttribute('data-plan');
        let planName = '';
        let price = '';
        let profiles = '';
        
        if (plan === 'individual') {
            planName = 'Perfil Individual';
            price = 'S/ 7.00/mes';
            profiles = '1 perfil';
        } else if (plan === 'familiar') {
            planName = 'Premium Familiar';
            price = 'S/ 32.90/mes';
            profiles = '4 cuentas Premium';
        }
        
        // Enviar mensaje por WhatsApp
        if (typeof WhatsApp !== 'undefined') {
            WhatsApp.sendPlanMessage('Spotify', planName, price, profiles);
        }
        
        closeModal();
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Spotify.init());
} else {
    Spotify.init();
}
