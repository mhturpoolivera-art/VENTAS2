const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/auth');

// Validaciones
const orderValidation = [
  body('order_code').notEmpty().withMessage('Código de pedido requerido'),
  body('platform').notEmpty().withMessage('Plataforma requerida'),
  body('plan').notEmpty().withMessage('Plan requerido'),
  body('quantity').isInt({ min: 1 }).withMessage('Cantidad debe ser mayor a 0'),
  body('unit_price').isFloat({ min: 0 }).withMessage('Precio unitario inválido'),
  body('total_price').isFloat({ min: 0 }).withMessage('Precio total inválido'),
  body('payment_method').notEmpty().withMessage('Método de pago requerido')
];

// Rutas públicas
router.post('/', orderValidation, orderController.createOrder);
router.get('/code/:code', orderController.getOrderByCode);

// Rutas protegidas (requieren autenticación)
router.get('/', authenticateToken, orderController.getAllOrders);
router.get('/stats', authenticateToken, orderController.getStats);
router.put('/:id', authenticateToken, orderController.updateOrderStatus);
router.delete('/:id', authenticateToken, orderController.deleteOrder);

module.exports = router;
