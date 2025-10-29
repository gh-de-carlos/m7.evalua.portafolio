# M7 Evaluación de portafolio

Imagina que eres parte de un equipo de desarrollo trabajando en una aplicación web para gestionar los usuarios y los pedidos de una tienda en línea. El objetivo es poder realizar operaciones CRUD (crear, leer, actualizar y eliminar) sobre las tablas de usuarios y pedidos en una base de datos PostgreSQL.

Tu tarea será implementar la conexión a la base de datos PostgreSQL utilizando buenas prácticas en el entorno Node.js. Además, deberás diseñar y manejar las relaciones entre las entidades de usuarios y pedidos de manera eficiente y escalable. Utilizarás un ORM como Sequelize para interactuar con la base de datos de manera sencilla, además de gestionar las transacciones para garantizar la consistencia de los datos.

Este proyecto te ayudará a mejorar tus habilidades en el manejo de bases de datos en aplicaciones Node.js y a aprender a manejar relaciones entre entidades, transacciones y el acceso a datos de forma eficiente.

## Instrucciones

### 1. Instalación y Configuración del Entorno

- Instala PostgreSQL en tu máquina local o utiliza una base de datos en la nube (como ElephantSQL o Heroku Postgres).
- Crea una base de datos llamada `tienda_online` y define las tablas necesarias para los usuarios y pedidos.
- Configura tu entorno de desarrollo en Node.js e instala Sequelize como ORM y pg para conectar tu aplicación a PostgreSQL.
- Asegúrate de configurar correctamente las variables de entorno (como el host, el puerto y las credenciales de la base de datos) en un archivo .env.

### 2. Definición de Modelos con Sequelize

- Crea un modelo para la tabla `Usuarios`, que debe tener los siguientes campos: `id`, `nombre`, `email` y `password`.
- Crea un modelo para la tabla `Pedidos`, que debe tener los campos: `id`, `usuario_id`, `producto`, `cantidad` y `fecha_pedido`.
- Establece las asociaciones entre los modelos:
    - Un `Usuario` puede tener muchos `Pedidos` (relación de uno a muchos).
    - Cada `Pedido` pertenece a un solo `Usuario`.
- Implementa las validaciones necesarias, como la validación del correo electrónico y la contraseña en el modelo `Usuarios`.

### 3. Operaciones CRUD en la Base de Datos

- Crea las siguientes rutas en tu aplicación Express:
    - Una ruta para crear un nuevo usuario (`POST /usuarios`).
    - Una ruta para obtener todos los usuarios (`GET /usuarios`).
    - Una ruta para actualizar un usuario (`PUT /usuarios/:id`).
    - Una ruta para eliminar un usuario (`DELETE /usuarios/:id`).
    - Una ruta para crear un nuevo pedido (`POST /pedidos`).
    - Una ruta para obtener todos los pedidos de un usuario específico (`GET /usuarios/:id/pedidos`).
- Utiliza Sequelize para manejar estas operaciones CRUD y asegúrate de manejar los errores correctamente.

### 4. Operaciones Transaccionales

- Implementa una transacción al crear un pedido. Si el proceso de inserción del pedido falla, asegúrate de revertir todos los cambios realizados en la base de datos.
- Utiliza el método transaction de Sequelize para manejar las transacciones de manera adecuada.

### 5. Pruebas y Verificación

- Prueba todas las rutas implementadas utilizando herramientas como Postman o Insomnia.
- Verifica que las relaciones entre usuarios y pedidos estén correctamente implementadas, y asegúrate de que los pedidos solo puedan ser creados si el usuario existe.
- Documenta cómo ejecutar y probar la aplicación en tu máquina local.

## Notas

Esta es una versión más simple que la evaluación de módulo. Una práctica muy bacán que ya me gusta en todos los casos es crear scripts simples que permiten automatizar el testeo de los endpoints con `curl`. Leí que Bruno permite crear scripts también pero ya no da el tiempo para explorar.

Al principio traté de hacerlo en un solo archivo pero me dejó un poco loco así que seguí el patrón del profe. 

Estuve a punto de pensar en un script que exponga una función para agregar los endpoints y luego simplemente usar cosas como getAll, getById(id), similar a como hace Sequelize para automatizar más fácil y no depender de los endpoints pero ya me dió flojera. La práctica de crear buena documentación también me gusta pero demanda casi tanto tiempo como hacer y revisar el código.

Ya casi me aprendo de memoria algunos patrones de Sequelize. Algo se avanza. 

### "Como ejecutar en tu máquina local"

```bash
# Crea un base de datos de nombre tienda_online
sudo -i -u postgres
psql
CREATE DATABASE tienda_online [WITH OWNER=tu_user];
# Clonas y haces cd al directorio
# Quita el ".example" de ".env.example" y agrega tus
# credenciales de postgres para realizar la conexión.
# instala las dependencias
npm i

# Ejecuta el proyecto
npm run start
```

### ¿Cómo testear?

Hay dos maneras: una entretenida y una fome.

- La entrete: 
    - dale permisos de ejecución al archivo `test_api.sh` con `chmod -x`
    - Ejecuta el archivo `./test_api.sh`: ejecutará varias requests con `curl`. Se ve lindo el output porque tengo `jq`.
    - Si no tienes `jq` no funcionarán. Puedes usar el editor para reemplazar todas las instancias de '| jq' por ''. Y ya puedes correrlo pero los output de `curl` son feazos.
- La fome: 
    - En el archivo [`API_TESTING.md`](./API_TESTING.md) hay ejemplos de los endpoints para ejecutar con `curl` o adaptádolos ligeramente, con Insomnia, Postman, Bruno y Juanito.

