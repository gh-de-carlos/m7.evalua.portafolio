import Usuario from './Usuario.js';
import Pedido from './Pedido.js';

// Definir las asociaciones entre modelos
Usuario.hasMany(Pedido, {
  foreignKey: 'usuario_id',
  as: 'pedidos'
});

Pedido.belongsTo(Usuario, {
  foreignKey: 'usuario_id',
  as: 'usuario'
});

// Exportar todos los modelos
export {
  Usuario,
  Pedido
};