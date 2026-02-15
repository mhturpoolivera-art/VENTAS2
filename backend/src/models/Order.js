const { db } = require('./database');

class Order {
  // Crear nuevo pedido
  static create(orderData) {
    const stmt = db.prepare(`
      INSERT INTO orders (
        order_code, platform, plan, quantity, 
        unit_price, total_price, payment_method,
        customer_phone, customer_name
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      orderData.order_code,
      orderData.platform,
      orderData.plan,
      orderData.quantity,
      orderData.unit_price,
      orderData.total_price,
      orderData.payment_method,
      orderData.customer_phone || null,
      orderData.customer_name || null
    );

    return this.findById(result.lastInsertRowid);
  }

  // Obtener pedido por ID
  static findById(id) {
    const stmt = db.prepare('SELECT * FROM orders WHERE id = ?');
    return stmt.get(id);
  }

  // Obtener pedido por código
  static findByCode(orderCode) {
    const stmt = db.prepare('SELECT * FROM orders WHERE order_code = ?');
    return stmt.get(orderCode);
  }

  // Obtener todos los pedidos con filtros
  static findAll(filters = {}) {
    let query = 'SELECT * FROM orders WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.platform) {
      query += ' AND platform = ?';
      params.push(filters.platform);
    }

    if (filters.payment_method) {
      query += ' AND payment_method = ?';
      params.push(filters.payment_method);
    }

    query += ' ORDER BY created_at DESC';

    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(filters.limit);
    }

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }

  // Actualizar estado del pedido
  static updateStatus(id, status, credentials = null, notes = null) {
    const updates = ['status = ?', 'updated_at = CURRENT_TIMESTAMP'];
    const params = [status];

    if (credentials) {
      updates.push('credentials = ?');
      params.push(credentials);
    }

    if (notes) {
      updates.push('notes = ?');
      params.push(notes);
    }

    params.push(id);

    const stmt = db.prepare(`
      UPDATE orders 
      SET ${updates.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...params);
    return this.findById(id);
  }

  // Obtener estadísticas
  static getStats() {
    const stats = db.prepare(`
      SELECT 
        COUNT(*) as total_orders,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        SUM(CASE WHEN status = 'completed' THEN total_price ELSE 0 END) as total_revenue,
        SUM(total_price) as potential_revenue
      FROM orders
    `).get();

    const platformStats = db.prepare(`
      SELECT 
        platform,
        COUNT(*) as count,
        SUM(total_price) as revenue
      FROM orders
      WHERE status = 'completed'
      GROUP BY platform
    `).all();

    return {
      ...stats,
      by_platform: platformStats
    };
  }

  // Eliminar pedido
  static delete(id) {
    const stmt = db.prepare('DELETE FROM orders WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = Order;
