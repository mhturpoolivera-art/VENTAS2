const API_URL = 'http://localhost:3000/api';
let authToken = localStorage.getItem('authToken');
let currentUser = null;

// Elementos del DOM
const loginScreen = document.getElementById('login-screen');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const userNameSpan = document.getElementById('user-name');
const refreshBtn = document.getElementById('refresh-btn');
const filterStatus = document.getElementById('filter-status');
const filterPlatform = document.getElementById('filter-platform');
const ordersTableBody = document.getElementById('orders-tbody');
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const closeModal = document.querySelector('.close');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    if (authToken) {
        showDashboard();
        loadOrders();
        loadStats();
    }
});

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            showDashboard();
            loadOrders();
            loadStats();
        } else {
            loginError.textContent = data.message || 'Error al iniciar sesión';
        }
    } catch (error) {
        loginError.textContent = 'Error de conexión con el servidor';
        console.error('Error:', error);
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    authToken = null;
    currentUser = null;
    showLogin();
});

// Mostrar dashboard
function showDashboard() {
    loginScreen.style.display = 'none';
    dashboard.style.display = 'block';
    if (currentUser) {
        userNameSpan.textContent = currentUser.username;
    }
}

// Mostrar login
function showLogin() {
    loginScreen.style.display = 'flex';
    dashboard.style.display = 'none';
    loginForm.reset();
    loginError.textContent = '';
}

// Cargar estadísticas
async function loadStats() {
    try {
        const response = await fetch(`${API_URL}/orders/stats`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const data = await response.json();

        if (data.success) {
            const stats = data.data;
            document.getElementById('total-orders').textContent = stats.total_orders || 0;
            document.getElementById('pending-orders').textContent = stats.pending || 0;
            document.getElementById('completed-orders').textContent = stats.completed || 0;
            document.getElementById('total-revenue').textContent = `S/ ${(stats.total_revenue || 0).toFixed(2)}`;
        }
    } catch (error) {
        console.error('Error al cargar estadísticas:', error);
    }
}

// Cargar pedidos
async function loadOrders() {
    try {
        const status = filterStatus.value;
        const platform = filterPlatform.value;
        
        let url = `${API_URL}/orders?`;
        if (status) url += `status=${status}&`;
        if (platform) url += `platform=${platform}&`;

        const response = await fetch(url, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const data = await response.json();

        if (data.success) {
            renderOrders(data.data);
        }
    } catch (error) {
        console.error('Error al cargar pedidos:', error);
        ordersTableBody.innerHTML = '<tr><td colspan="9" class="loading">Error al cargar pedidos</td></tr>';
    }
}

// Renderizar pedidos en la tabla
function renderOrders(orders) {
    if (orders.length === 0) {
        ordersTableBody.innerHTML = '<tr><td colspan="9" class="loading">No hay pedidos</td></tr>';
        return;
    }

    ordersTableBody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>${order.order_code}</strong></td>
            <td>${order.platform}</td>
            <td>${order.plan}</td>
            <td>${order.quantity}</td>
            <td>S/ ${order.total_price.toFixed(2)}</td>
            <td>${order.payment_method}</td>
            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            <td>${formatDate(order.created_at)}</td>
            <td>
                <button class="btn-edit" onclick="editOrder(${order.id})">Editar</button>
            </td>
        </tr>
    `).join('');
}

// Obtener texto del estado
function getStatusText(status) {
    const statusMap = {
        'pending': 'Pendiente',
        'completed': 'Completado',
        'cancelled': 'Cancelado'
    };
    return statusMap[status] || status;
}

// Formatear fecha
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('es-PE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Editar pedido
async function editOrder(orderId) {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        const data = await response.json();
        const order = data.data.find(o => o.id === orderId);

        if (order) {
            document.getElementById('edit-order-id').value = order.id;
            document.getElementById('edit-code').value = order.order_code;
            document.getElementById('edit-status').value = order.status;
            document.getElementById('edit-credentials').value = order.credentials || '';
            document.getElementById('edit-notes').value = order.notes || '';
            editModal.style.display = 'block';
        }
    } catch (error) {
        console.error('Error al cargar pedido:', error);
        alert('Error al cargar el pedido');
    }
}

// Guardar cambios del pedido
editForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const orderId = document.getElementById('edit-order-id').value;
    const status = document.getElementById('edit-status').value;
    const credentials = document.getElementById('edit-credentials').value;
    const notes = document.getElementById('edit-notes').value;

    try {
        const response = await fetch(`${API_URL}/orders/${orderId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ status, credentials, notes })
        });

        const data = await response.json();

        if (data.success) {
            alert('Pedido actualizado exitosamente');
            editModal.style.display = 'none';
            loadOrders();
            loadStats();
        } else {
            alert('Error al actualizar pedido: ' + data.message);
        }
    } catch (error) {
        console.error('Error al actualizar pedido:', error);
        alert('Error de conexión');
    }
});

// Cerrar modal
closeModal.addEventListener('click', () => {
    editModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === editModal) {
        editModal.style.display = 'none';
    }
});

// Event listeners para filtros
refreshBtn.addEventListener('click', () => {
    loadOrders();
    loadStats();
});

filterStatus.addEventListener('change', loadOrders);
filterPlatform.addEventListener('change', loadOrders);

// Auto-refresh cada 30 segundos
setInterval(() => {
    if (authToken && dashboard.style.display !== 'none') {
        loadOrders();
        loadStats();
    }
}, 30000);
