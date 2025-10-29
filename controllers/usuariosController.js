import { Usuario, Pedido } from '../models/index.js';

// Crear un nuevo usuario
export const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    
    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      password
    });
    
    res.status(201).json({
      exito: true,
      mensaje: 'Usuario creado exitosamente',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        createdAt: nuevoUsuario.createdAt
      }
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        exito: false,
        mensaje: 'Datos de entrada inválidos',
        errores: error.errors.map(err => err.message)
      });
    }
    
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        exito: false,
        mensaje: 'El email ya está registrado'
      });
    }
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};

// Obtener todos los usuarios
export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: ['id', 'nombre', 'email', 'createdAt', 'updatedAt']
    });
    
    res.json({
      exito: true,
      mensaje: 'Usuarios obtenidos exitosamente',
      cantidad: usuarios.length,
      usuarios
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};

// Actualizar un usuario
export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, password } = req.body;
    
    const usuario = await Usuario.findByPk(id);
    
    if (!usuario) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Usuario no encontrado'
      });
    }
    
    await usuario.update({
      nombre,
      email,
      password
    });
    
    res.json({
      exito: true,
      mensaje: 'Usuario actualizado exitosamente',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        updatedAt: usuario.updatedAt
      }
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        exito: false,
        mensaje: 'Datos de entrada inválidos',
        errores: error.errors.map(err => err.message)
      });
    }
    
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        exito: false,
        mensaje: 'El email ya está registrado'
      });
    }
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};

// Eliminar un usuario
export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const usuario = await Usuario.findByPk(id);
    
    if (!usuario) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Usuario no encontrado'
      });
    }
    
    // Verificar si el usuario tiene pedidos
    const pedidos = await Pedido.count({ where: { usuario_id: id } });
    
    if (pedidos > 0) {
      return res.status(400).json({
        exito: false,
        mensaje: 'No se puede eliminar el usuario porque tiene pedidos asociados'
      });
    }
    
    await usuario.destroy();
    
    res.json({
      exito: true,
      mensaje: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};

// Obtener todos los pedidos de un usuario específico
export const obtenerPedidosUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verificar que el usuario existe
    const usuario = await Usuario.findByPk(id, {
      attributes: ['id', 'nombre', 'email']
    });
    
    if (!usuario) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Usuario no encontrado'
      });
    }
    
    // Obtener los pedidos del usuario
    const pedidos = await Pedido.findAll({
      where: { usuario_id: id },
      order: [['fecha_pedido', 'DESC']],
      attributes: ['id', 'producto', 'cantidad', 'fecha_pedido', 'createdAt', 'updatedAt']
    });
    
    res.json({
      exito: true,
      mensaje: 'Pedidos obtenidos exitosamente',
      usuario: usuario,
      cantidad_pedidos: pedidos.length,
      pedidos
    });
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({
      exito: false,
      mensaje: 'Error interno del servidor'
    });
  }
};