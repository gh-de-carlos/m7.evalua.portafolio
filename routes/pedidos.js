import express from 'express';
import { crearPedido } from '../controllers/pedidosController.js';

const router = express.Router();

// Rutas para pedidos
router.post('/', crearPedido); // POST /pedidos

export default router;