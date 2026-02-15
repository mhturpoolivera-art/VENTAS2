const Order = require('../models/Order');
const { validationResult } = require('express-validator');

// Crear nuevo pedido
exports.createOrder = (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const order = Order.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Pedido creado exitosamente',
      data: order
    });
  } catch (error) {
    console.error('Error al crear pedido:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear el pedido',
      error: error.message
    });
  }
};

// Obtener todos los pedidos
exports.getAllOrders = (req, res) => {
  try {
    const filters = {
      status: req.query.status,
      platform: req.query.platform,
      payment_method: req.query.payment_method,
      limit: req.query.limit ? parseInt(req.query.limit) : null
    };

    const orders = Order.findAll(filters);
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los pedidos',
      error: error.message
    });
  }
};

// Obtener pedido por código
exports.getOrderByCode = (req, res) => {
  try {
    const { code } = req.params;
    const order = Order.findByCode(code);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Pedido no encontrado'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Error al obtener pedido:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el pedido',
      error: error.message
    });
  }
};

// Actualizar estado del pedido
exports.updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status, credentials, notes } = req.body;

    const validStatuses = ['pending', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Estado inválido'
      });
    }

    const order = Order.updateStatus(id, status, credentials, notes);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Pedido no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Pedido actualizado exitosamente',
      data: order
    });
  } catch (error) {
    console.error('Error al actualizar pedido:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el pedido',
      error: error.message
    });
  }
};

// Obtener estadísticas
exports.getStats = (req, res) => {
  try {
    const stats = Order.getStats();
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadísticas',
      error: error.message
    });
  }
};

// Eliminar pedido
exports.deleteOrder = (req, res) => {
  try {
    const { id } = req.params;
    Order.delete(id);

    res.json({
      success: true,
      message: 'Pedido eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar pedido:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el pedido',
      error: error.message
    });
  }
};
