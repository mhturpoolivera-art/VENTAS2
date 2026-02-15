// WhatsApp Integration
const WhatsApp = {
    // Configura tu número de WhatsApp Business aquí (con código de país, sin +)
    phoneNumber: '51938470736', // WhatsApp Business de MGH
    
    // Número de Yape para pagos
    yapeNumber: '900248837',
    
    // Mensaje predeterminado
    defaultMessage: '¡Hola! Me interesa obtener una cuenta premium de streaming.',
    
    init() {
        this.createButton();
    },
    
    createButton() {
        const whatsappHTML = `
            <div class="whatsapp-float">
                <span class="whatsapp-tooltip">¿Necesitas ayuda? Chatea con nosotros</span>
                <a href="${this.getWhatsAppLink()}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="whatsapp-button"
                   aria-label="Contactar por WhatsApp">
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-4.713 1.262 1.262-4.669-0.292-0.508c-1.207-2.100-1.847-4.507-1.847-6.924 0-7.435 6.050-13.485 13.485-13.485s13.485 6.050 13.485 13.485c0 7.435-6.050 13.485-13.485 13.485zM22.282 18.748c-0.397-0.199-2.349-1.159-2.713-1.292s-0.629-0.199-0.894 0.199c-0.265 0.397-1.026 1.292-1.258 1.557s-0.463 0.298-0.86 0.099c-0.397-0.199-1.676-0.618-3.192-1.969-1.18-1.053-1.977-2.352-2.209-2.749s-0.025-0.612 0.174-0.811c0.179-0.178 0.397-0.463 0.596-0.695s0.265-0.397 0.397-0.662c0.132-0.265 0.066-0.497-0.033-0.695s-0.894-2.151-1.225-2.945c-0.322-0.774-0.649-0.67-0.894-0.682-0.231-0.012-0.497-0.015-0.762-0.015s-0.695 0.099-1.059 0.497c-0.364 0.397-1.391 1.359-1.391 3.314s1.424 3.845 1.623 4.110c0.199 0.265 2.807 4.283 6.802 6.008 0.95 0.411 1.692 0.657 2.27 0.841 0.955 0.303 1.824 0.26 2.513 0.158 0.767-0.115 2.349-0.96 2.681-1.888s0.331-1.723 0.232-1.888c-0.099-0.165-0.364-0.265-0.762-0.463z"/>
                    </svg>
                </a>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', whatsappHTML);
    },
    
    getWhatsAppLink() {
        const message = encodeURIComponent(this.defaultMessage);
        return `https://wa.me/${this.phoneNumber}?text=${message}`;
    },
    
    // Función para enviar mensaje personalizado con información del plan
    sendPlanMessage(platform, plan, price, profiles) {
        // Mostrar modal para seleccionar cantidad
        this.showQuantityModal(platform, plan, price, profiles);
    },
    
    showQuantityModal(platform, plan, price, profiles) {
        // Crear modal de cantidad si no existe
        let modal = document.getElementById('quantity-modal');
        if (!modal) {
            const modalHTML = `
                <div id="quantity-modal" class="modal" style="display: flex;">
                    <div class="modal-box" style="max-width: 450px;">
                        <span class="modal-close" onclick="document.getElementById('quantity-modal').style.display='none'">&times;</span>
                        <h2 style="margin-bottom: 1.5rem;">Completa tu pedido</h2>
                        
                        <div style="margin: 1.5rem 0;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Cantidad de cuentas/perfiles:</label>
                            <input type="number" id="quantity-input" min="1" max="10" value="1" 
                                   style="width: 100%; padding: 0.8rem; font-size: 1.1rem; border: 2px solid #ddd; border-radius: 8px; text-align: center;">
                        </div>
                        
                        <div style="margin: 1.5rem 0;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Método de pago:</label>
                            <select id="payment-method" style="width: 100%; padding: 0.8rem; font-size: 1rem; border: 2px solid #ddd; border-radius: 8px; cursor: pointer;">
                                <option value="Yape">💳 Yape</option>
                                <option value="Plin">📱 Plin</option>
                                <option value="Transferencia bancaria">🏦 Transferencia bancaria</option>
                                <option value="Efectivo">💵 Efectivo</option>
                            </select>
                        </div>
                        
                        <div style="background: #f5f5f5; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                            <p style="margin: 0.3rem 0; color: #666; font-size: 0.9rem;">
                                Precio por unidad: <strong id="unit-price"></strong>
                            </p>
                            <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; font-weight: bold; color: #e50914;">
                                Total a pagar: <strong id="total-price"></strong>
                            </p>
                        </div>
                        
                        <button id="confirm-quantity-btn" class="btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem; background: #25D366; border: none; border-radius: 8px; color: white; font-weight: 600; cursor: pointer;">
                            📱 Continuar por WhatsApp
                        </button>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            modal = document.getElementById('quantity-modal');
        }
        
        // Extraer precio numérico
        const priceMatch = price.match(/[\d.]+/);
        const unitPrice = priceMatch ? parseFloat(priceMatch[0]) : 0;
        
        // Actualizar información del modal
        document.getElementById('unit-price').textContent = price;
        document.getElementById('total-price').textContent = price;
        
        // Actualizar precio total cuando cambie la cantidad
        const quantityInput = document.getElementById('quantity-input');
        quantityInput.value = 1;
        quantityInput.oninput = function() {
            const quantity = parseInt(this.value) || 1;
            const total = (unitPrice * quantity).toFixed(2);
            const currency = price.includes('S/') ? 'S/' : price.includes('PEN') ? 'PEN' : '$';
            document.getElementById('total-price').textContent = `${currency} ${total}`;
        };
        
        // Mostrar modal
        modal.style.display = 'flex';
        
        // Configurar botón de confirmación
        const confirmBtn = document.getElementById('confirm-quantity-btn');
        confirmBtn.onclick = () => {
            const quantity = parseInt(quantityInput.value) || 1;
            const total = (unitPrice * quantity).toFixed(2);
            const currency = price.includes('S/') ? 'S/' : price.includes('PEN') ? 'PEN' : '$';
            const totalPrice = `${currency} ${total}`;
            const paymentMethod = document.getElementById('payment-method').value;
            
            modal.style.display = 'none';
            this.sendWhatsAppMessage(platform, plan, totalPrice, profiles, quantity, paymentMethod);
        };
    },
    
    sendWhatsAppMessage(platform, plan, totalPrice, profilesPerUnit, quantity, paymentMethod) {
        // Generar código único de pedido
        const orderCode = this.generateOrderCode();
        
        // Extraer precio numérico
        const priceMatch = totalPrice.match(/[\d.]+/);
        const unitPrice = priceMatch ? parseFloat(priceMatch[0]) / quantity : 0;
        
        // Guardar pedido en el backend
        this.saveOrderToBackend({
            order_code: orderCode,
            platform: platform,
            plan: plan,
            quantity: quantity,
            unit_price: unitPrice,
            total_price: parseFloat(priceMatch[0]),
            payment_method: paymentMethod
        });
        
        let message = '';
        
        if (paymentMethod === 'Yape' || paymentMethod === 'Plin') {
            const paymentNumber = paymentMethod === 'Yape' ? this.yapeNumber : this.yapeNumber;
            message = `Hola! Quiero comprar:

${platform} - ${plan}
Cantidad: ${quantity} ${quantity === 1 ? 'cuenta' : 'cuentas'}
Total: ${totalPrice}

CÓDIGO DE PEDIDO: ${orderCode}

Voy a yapear a: ${paymentNumber}
Cuando haga el pago te envío la captura.`;
        } else {
            message = `Hola! Quiero comprar:

${platform} - ${plan}
Cantidad: ${quantity} ${quantity === 1 ? 'cuenta' : 'cuentas'}
Total: ${totalPrice}

CÓDIGO DE PEDIDO: ${orderCode}

Método de pago: ${paymentMethod}

¿Cómo procedo con el pago?`;
        }
        
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${this.phoneNumber}?text=${encodedMessage}`, '_blank');
    },
    
    async saveOrderToBackend(orderData) {
        try {
            const response = await fetch('http://localhost:3000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ Pedido guardado en el backend:', result.data);
            } else {
                console.error('❌ Error al guardar pedido:', result.message);
            }
        } catch (error) {
            console.error('❌ Error de conexión con el backend:', error);
            // El pedido continúa por WhatsApp aunque falle el backend
        }
    },
    
    generateOrderCode() {
        // Generar código único: MGH-XXXX (4 dígitos aleatorios + timestamp)
        const timestamp = Date.now().toString().slice(-4);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `MGH-${timestamp}${random}`;
    }
};

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => WhatsApp.init());
} else {
    WhatsApp.init();
}
