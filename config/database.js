import { Sequelize } from 'sequelize';
import { config } from 'dotenv';

config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    dialect: 'postgres',
    logging: console.log,
  }
);

// Verificamos la conexión a la BD
export const conectarBaseDatos = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida correctamente.');
    return true;
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error.message);
    console.log('Continuando sin conexión a la base de datos (para demostración de la estructura refactorizada)');
    return false; 
  }
};

// Crear tablas a partir de modelos
export const sincronizarModelos = async () => {
  try {
    await sequelize.sync({ force: false });
    console.log('Modelos sincronizados con la base de datos.');
    return true;
  } catch (error) {
    console.error('Error al sincronizar modelos:', error);
    return false;
  }
};

export default sequelize;