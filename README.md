# MGH Streaming - Sistema de Ventas

Sistema completo de ventas de cuentas de streaming con backend, base de datos y panel de administración.

## 🚀 Características

### Frontend
- ✅ Página web moderna y responsive
- ✅ 4 plataformas: Netflix, YouTube Premium, Spotify, Crunchyroll
- ✅ Videos intro animados
- ✅ Selector de cantidad y método de pago
- ✅ Integración con WhatsApp Business
- ✅ Códigos únicos de pedido (MGH-XXXX)
- ✅ Cálculo automático de totales

### Backend
- ✅ API REST con Node.js + Express
- ✅ Base de datos SQLite
- ✅ Autenticación con JWT
- ✅ CRUD completo de pedidos
- ✅ Sistema de estadísticas
- ✅ Validaciones y seguridad

### Panel Admin
- ✅ Dashboard con estadísticas en tiempo real
- ✅ Gestión completa de pedidos
- ✅ Filtros por estado y plataforma
- ✅ Actualización de estados
- ✅ Registro de credenciales
- ✅ Auto-refresh cada 30 segundos

## 📦 Instalación

### 1. Instalar dependencias del backend

\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Configurar variables de entorno

Copia el archivo \`.env.example\` a \`.env\` y configura tus valores:

\`\`\`bash
cp .env.example .env
\`\`\`

Edita \`.env\`:
\`\`\`
PORT=3000
JWT_SECRET=tu_clave_secreta_muy_segura
ADMIN_USERNAME=admin
ADMIN_PASSWORD=tu_contraseña_segura
\`\`\`

### 3. Crear usuario administrador

Ejecuta este comando para crear el primer usuario admin:

\`\`\`bash
curl -X POST http://localhost:3000/api/auth/setup \\
  -H "Content-Type: application/json" \\
  -d '{"username":"admin","password":"admin123"}'
\`\`\`

O usa Postman/Insomnia para hacer la petición POST.

### 4. Iniciar el servidor

\`\`\`bash
npm start
\`\`\`

Para desarrollo con auto-reload:
\`\`\`bash
npm run dev
\`\`\`

## 🌐 URLs

- **Página principal**: http://localhost:3000
- **Panel admin**: http://localhost:3000/admin
- **API**: http://localhost:3000/api

## 📱 Configuración de WhatsApp

Edita el archivo \`js/whatsapp.js\` línea 3:

\`\`\`javascript
phoneNumber: '51938470736', // Tu número de WhatsApp Business
\`\`\`

## 🔐 Credenciales por defecto

- **Usuario**: admin
- **Contraseña**: admin123

⚠️ **IMPORTANTE**: Cambia estas credenciales en producción.

## 📊 API Endpoints

### Autenticación
- \`POST /api/auth/login\` - Iniciar sesión
- \`POST /api/auth/setup\` - Crear primer usuario admin

### Pedidos
- \`POST /api/orders\` - Crear pedido (público)
- \`GET /api/orders\` - Listar pedidos (requiere auth)
- \`GET /api/orders/code/:code\` - Buscar por código (público)
- \`PUT /api/orders/:id\` - Actualizar pedido (requiere auth)
- \`DELETE /api/orders/:id\` - Eliminar pedido (requiere auth)
- \`GET /api/orders/stats\` - Estadísticas (requiere auth)

## 🔄 Flujo de trabajo

1. **Cliente hace pedido**:
   - Selecciona plataforma y plan
   - Elige cantidad y método de pago
   - Se genera código único (MGH-XXXX)
   - Pedido se guarda en base de datos
   - Se abre WhatsApp con el mensaje

2. **Administrador gestiona**:
   - Ve el pedido en el panel admin
   - Cliente envía comprobante de pago
   - Admin verifica el pago
   - Actualiza estado a "Completado"
   - Registra las credenciales
   - Envía credenciales al cliente

3. **Estadísticas**:
   - Total de pedidos
   - Pendientes/Completados/Cancelados
   - Ingresos totales
   - Ventas por plataforma

## 🛠️ Tecnologías

### Frontend
- HTML5, CSS3, JavaScript (Vanilla)
- Diseño responsive
- Animaciones CSS

### Backend
- Node.js
- Express.js
- SQLite (better-sqlite3)
- JWT para autenticación
- bcryptjs para encriptación

## 📁 Estructura del proyecto

\`\`\`
/
├── index.html              # Página principal
├── styles.css              # Estilos globales
├── js/                     # JavaScript frontend
│   ├── main.js
│   ├── whatsapp.js
│   ├── netflix.js
│   ├── spotify.js
│   ├── youtube.js
│   └── crunchyroll.js
├── css/                    # Estilos por plataforma
├── admin/                  # Panel de administración
│   ├── index.html
│   ├── admin.css
│   └── admin.js
└── backend/                # Backend Node.js
    ├── server.js
    ├── package.json
    ├── .env
    ├── src/
    │   ├── models/
    │   ├── controllers/
    │   ├── routes/
    │   └── middleware/
    └── database/
        └── mgh.db
\`\`\`

## 🔒 Seguridad

- ✅ Autenticación JWT
- ✅ Contraseñas encriptadas con bcrypt
- ✅ Validación de datos
- ✅ Protección de rutas sensibles
- ✅ Variables de entorno para secretos

## 📝 Notas

- La base de datos se crea automáticamente al iniciar el servidor
- Los pedidos se guardan incluso si el backend está offline (solo WhatsApp)
- El panel admin se actualiza automáticamente cada 30 segundos
- Todos los precios están en Soles (S/)

## 🆘 Soporte

Para problemas o preguntas, contacta a través de WhatsApp: +51 938 470 736

## 📄 Licencia

Uso privado - MGH © 2024
