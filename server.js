import express from 'express';
import { config } from 'dotenv';
import { conectarBaseDatos, sincronizarModelos } from './config/database.js';
import usuariosRoutes from './routes/usuarios.js';
import pedidosRoutes from './routes/pedidos.js';

// Cargar variables de entorno
config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Importar modelos para establecer asociaciones
import './models/index.js';

// Ruta raíz - Lista de todos los endpoints
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de Tienda Online',
    version: process.env.APP_VERSION || '1.0.0',
    endpoints: [
      {
        metodo: 'GET',
        ruta: '/',
        descripcion: 'Información de la API y lista de endpoints'
      },
      {
        metodo: 'POST',
        ruta: '/usuarios',
        descripcion: 'Crear un nuevo usuario'
      },
      {
        metodo: 'GET',
        ruta: '/usuarios',
        descripcion: 'Obtener todos los usuarios'
      },
      {
        metodo: 'PUT',
        ruta: '/usuarios/:id',
        descripcion: 'Actualizar un usuario específico'
      },
      {
        metodo: 'DELETE',
        ruta: '/usuarios/:id',
        descripcion: 'Eliminar un usuario específico'
      },
      {
        metodo: 'POST',
        ruta: '/pedidos',
        descripcion: 'Crear un nuevo pedido'
      },
      {
        metodo: 'GET',
        ruta: '/usuarios/:id/pedidos',
        descripcion: 'Obtener todos los pedidos de un usuario específico'
      }
    ]
  });
});

// Configurar las rutas
app.use('/usuarios', usuariosRoutes);
app.use('/pedidos', pedidosRoutes);

// Middleware para manejar rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    exito: false,
    mensaje: 'Endpoint no encontrado',
    sugerencia: 'Visita / para ver todos los endpoints disponibles'
  });
});

// Función para inicializar la base de datos y el servidor
async function iniciarServidor() {
  try {
    // Probar la conexión a la base de datos
    const conexionExitosa = await conectarBaseDatos();
    
    if (conexionExitosa) {
      // Solo sincronizar si la conexión fue exitosa
      const sincronizacionExitosa = await sincronizarModelos();
      if (!sincronizacionExitosa) {
        console.warn('No se pudieron sincronizar los modelos, pero el servidor continuará');
      }
    }
    
    // Iniciar el servidor independientemente del estado de la BD
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
      console.log(`Visita http://localhost:${PORT}/ para ver todos los endpoints disponibles`);
      if (!conexionExitosa) {
        console.log('⚠️  NOTA: La base de datos no está conectada. Los endpoints mostrarán errores de BD.');
      }
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

// Iniciar el servidor
// Esto funciona como función de efecto secundario
// pero me deja un poco loco así q utilizaré un
// bloque try/catch de toda la vida
// iniciarServidor();

try {
  await iniciarServidor();
} catch (error) {
  console.error('Ups!...', error);
  process.exit(1);
}