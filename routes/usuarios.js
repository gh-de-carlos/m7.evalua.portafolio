import express from 'express';
import {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario,
  obtenerPedidosUsuario
} from '../controllers/usuariosController.js';

const router = express.Router();

// Rutas para usuarios
router.post('/', crearUsuario);                    // POST /usuarios
router.get('/', obtenerUsuarios);                  // GET /usuarios
router.put('/:id', actualizarUsuario);             // PUT /usuarios/:id
router.delete('/:id', eliminarUsuario);            // DELETE /usuarios/:id
router.get('/:id/pedidos', obtenerPedidosUsuario); // GET /usuarios/:id/pedidos

export default router;