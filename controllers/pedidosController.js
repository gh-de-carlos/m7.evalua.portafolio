import sequelize from '../config/database.js';
import { Usuario, Pedido } from '../models/index.js';

// Crear un nuevo pedido (con transacción)
export const crearPedido = async (req, res) => {
  const t = await sequelize.transaction();
  
  try {
    const { usuario_id, producto, cantidad } = req.body;
    
    // Verificar que el usuario existe
    const usuario = await Usuario.findByPk(usuario_id, { transaction: t });
    
    if (!usuario) {
      await t.rollback();
      return res.status(404).json({
        exito: false,
        mensaje: 'Usuario no encontrado'
      });
    }
    
    // Crear el pedido
    const nuevoPedido = await Pedido.create({
      usuario_id,
      producto,
      cantidad,
      fecha_pedido: new Date()
    }, { transaction: t });
    
    // Confirmar la transacción
    await t.commit();
    
    res.status(201).json({
      exito: true,
      mensaje: 'Pedido creado exitosamente',
      pedido: {
        id: nuevoPedido.id,
        usuario_id: nuevoPedido.usuario_id,
        producto: nuevoPedido.producto,
        cantidad: nuevoPedido.cantidad,
        fecha_pedido: nuevoPedido.fecha_pedido,
        createdAt: nuevoPedido.createdAt
      }
    });
  } catch (error) {
    // Revertir la transacción en caso de error
    await t.rollback();
    console.error('Error al crear pedido:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        exito: false,
        mensaje: 'Datos de entrada inválidos',
        errores: error.errors.map(err => err.message)
      });
    }
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};