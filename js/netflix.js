// Netflix module
const Netflix = {
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Botones de compra en cada tarjeta
        const planButtons = document.querySelectorAll('.netflix-plan-btn');
        planButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handlePlanSelection(e.target);
            });
        });
    },

    handlePlanSelection(button) {
        const planType = button.getAttribute('data-plan');
        let planName = '';
        let price = '';
        let profiles = '';
        
        if (planType === 'individual') {
            planName = 'Perfil Individual';
            price = 'S/ 10.00';
            profiles = '1 perfil';
        } else if (planType === 'completa') {
            planName = 'Cuenta Completa';
            price = 'S/ 49.00';
            profiles = '4 perfiles';
        }
        
        // Enviar mensaje por WhatsApp
        if (typeof WhatsApp !== 'undefined') {
            WhatsApp.sendPlanMessage('Netflix', planName, price, profiles);
        }
        
        closeModal();
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Netflix.init());
} else {
    Netflix.init();
}
