// Crunchyroll module
const Crunchyroll = {
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Toggle buttons (Mensual/Anual)
        const toggleButtons = document.querySelectorAll('.crunchyroll-toggle-btn');
        toggleButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleToggle(e.target);
            });
        });

        // Plan buttons
        const planButtons = document.querySelectorAll('.crunchyroll-plan-btn');
        planButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handlePurchase(e.target);
            });
        });
    },

    handleToggle(button) {
        const toggleButtons = document.querySelectorAll('.crunchyroll-toggle-btn');
        toggleButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Here you could update prices based on monthly/annual selection
        const isAnnual = button.textContent.includes('Anual');
        console.log('Selected plan type:', isAnnual ? 'Annual' : 'Monthly');
    },

    handlePurchase(button) {
        const card = button.closest('.crunchyroll-plan-card');
        const planName = card.querySelector('.crunchyroll-plan-title').textContent;
        const price = card.querySelector('.crunchyroll-plan-price').textContent;
        
        // Determinar cantidad de dispositivos según el plan
        let profiles = '1 dispositivo';
        if (planName.toLowerCase().includes('mega')) {
            profiles = '4 dispositivos';
        }
        
        // Enviar mensaje por WhatsApp
        if (typeof WhatsApp !== 'undefined') {
            WhatsApp.sendPlanMessage('Crunchyroll', planName, price, profiles);
        }
        
        closeModal();
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Crunchyroll.init());
} else {
    Crunchyroll.init();
}
