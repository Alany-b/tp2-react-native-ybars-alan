# Gestor de Tareas - Task Manager

Una aplicación web moderna y responsiva para gestionar tus tareas de forma eficiente. Construida con React en el front-end y Node.js + Express en el back-end, conectada a una base de datos MongoDB.

## 🎯 ¿Qué hace la aplicación?

**Gestor de Tareas** es una herramienta de productividad que permite:

- ✅ **Crear tareas** — Añade nuevas tareas con título y descripción detallada
- 📝 **Editar tareas** — Modifica el contenido de tus tareas existentes
- 🗑️ **Eliminar tareas** — Borra tareas que ya no necesites
- 📋 **Listar tareas** — Visualiza todas tus tareas en una interfaz limpia y moderna
- 💾 **Persistencia** — Los datos se guardan automáticamente en MongoDB

La aplicación está diseñada para ser rápida, intuitiva y fácil de usar, con una interfaz visual atractiva gracias a Tailwind CSS.

---

## 🛠️ Requisitos previos

Antes de instalar la aplicación, asegúrate de tener lo siguiente instalado:

- **Node.js** (versión 18 o superior) — [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)
- **MongoDB** (versión 5 o superior) — [Descargar](https://www.mongodb.com/try/download/community)

Verifica que tengas todo instalado:

```bash
node --version
npm --version
mongosh --version
```

---

## 📦 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd "c:\Users\IPF-2026\Desktop\TSDSM\TLP III (REACT NATIVE)\proyecto-tareas"
```

### 2. Instalar dependencias del back-end

```bash
cd back-end
npm install
```

### 3. Instalar dependencias del front-end

```bash
cd ../front-end
npm install
```

### 4. Configurar MongoDB

Asegúrate de que MongoDB esté ejecutándose en tu máquina:

```bash
# En Windows (si está instalado como servicio)
mongosh
```

Si MongoDB no está ejecutándose, inicia el servicio:
- **Windows**: Abre "Servicios" → busca "MongoDB" → inicia el servicio
- **Alternativa**: Ejecuta `mongod` en una terminal

### 5. Verificar la configuración del back-end

El archivo `.env` ya contiene la configuración necesaria:

```env
PORT = 3001
```

Esto conecta el back-end al puerto **3001** y a MongoDB en `mongodb://127.0.0.1:27017/test`.

---

## 🚀 Cómo correr la aplicación

### Terminal 1: Ejecutar el back-end

```bash
cd back-end
npm run dev
```

Deberías ver en consola:
```
Servidor escuchando en el puerto 3001
```

### Terminal 2: Ejecutar el front-end

```bash
cd front-end
npm run dev
```

Deberías ver en consola:
```
VITE v8.0.4  ready in 1234 ms

➜  Local:   http://localhost:5173/
```

### 3. Abre tu navegador

Ve a: **http://localhost:5173/**

¡La aplicación está lista para usar! 🎉

---

## 📖 Cómo usar la aplicación

### Crear una tarea

1. En el **panel izquierdo**, completa los campos:
   - **Título**: El nombre de tu tarea (ej: "Comprar alimentos")
   - **Descripción**: Detalles adicionales (ej: "Pan, leche, huevo")

2. Haz clic en el botón **"Crear tarea"**

3. La tarea aparecerá automáticamente en la **lista de tareas**

### Ver todas tus tareas

En el **panel derecho** ves todas las tareas guardadas. Se muestra:
- El total de tareas
- Título y descripción de cada una
- Botones para editar o eliminar

### Editar una tarea

1. Haz clic en el botón **"Editar"** en la tarea que deseas modificar

2. Los datos de la tarea aparecerán en el formulario

3. Realiza los cambios que necesites

4. Haz clic en **"Actualizar tarea"**

5. Haz clic en **"Cancelar edición"** para volver al modo crear (opcional)

### Eliminar una tarea

1. Haz clic en el botón **"Eliminar"** en la tarea

2. Confirma la acción en el cuadro de diálogo

3. La tarea se borrará instantáneamente

### Limpiar el formulario

Haz clic en **"Limpiar formulario"** para resetear los campos sin guardar cambios.

---

## 🗂️ Estructura del proyecto

```
proyecto-tareas/
├── back-end/
│   ├── app.js                    # Servidor Express principal
│   ├── package.json
│   ├── .env                      # Configuración (puerto)
│   └── src/
│       ├── config/
│       │   └── db.js             # Conexión a MongoDB
│       ├── controllers/
│       │   └── task.controller.js # Lógica de tareas
│       ├── model/
│       │   └── task.model.js     # Esquema de tareas
│       └── routes/
│           └── task.routes.js    # Rutas de la API
│
├── front-end/
│   ├── src/
│   │   ├── App.jsx               # Componente raíz
│   │   ├── main.jsx              # Entrada de la app
│   │   ├── index.css             # Estilos globales
│   │   ├── components/
│   │   │   ├── TaskForm.jsx      # Formulario de tareas
│   │   │   ├── TaskList.jsx      # Lista de tareas
│   │   │   └── TaskItem.jsx      # Elemento individual
│   │   ├── pages/
│   │   │   └── Home.jsx          # Página principal
│   │   └── hooks/
│   │       └── useTasks.js       # Hook personalizado para API
│   ├── package.json
│   ├── vite.config.js            # Configuración Vite
│   └── index.html
│
└── README.md                     # Este archivo
```

---

## 🔌 API REST - Endpoints

La aplicación expone los siguientes endpoints en `http://localhost:3001/api`:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/tasks` | Obtener todas las tareas |
| `POST` | `/tasks` | Crear una nueva tarea |
| `GET` | `/tasks/:id` | Obtener una tarea por ID |
| `PUT` | `/tasks/:id` | Actualizar una tarea |
| `DELETE` | `/tasks/:id` | Eliminar una tarea |

### Ejemplo de petición (POST)

```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi tarea","description":"Descripción de la tarea"}'
```

---

## 🎨 Tecnologías utilizadas

### Front-end
- **React 19** — Librería de interfaz de usuario
- **Vite** — Bundler rápido y moderno
- **Tailwind CSS** — Framework de estilos utilitarios
- **JavaScript (ES6+)** — Lenguaje de programación

### Back-end
- **Node.js** — Entorno de ejecución
- **Express 5** — Framework web
- **Mongoose** — ODM para MongoDB
- **CORS** — Middleware para peticiones cruzadas
- **dotenv** — Gestión de variables de entorno

### Base de datos
- **MongoDB** — Base de datos NoSQL

---

## 🐛 Solución de problemas

### "No se puede conectar a MongoDB"

- ✅ Asegúrate de que MongoDB está en ejecución
- ✅ Verifica que el puerto 27017 esté disponible
- ✅ En Windows, inicia el servicio MongoDB desde "Servicios"

### "Error: EADDRINUSE :::3001"

El puerto 3001 ya está en uso. Soluciones:

```bash
# Encuentra qué proceso usa el puerto 3001
netstat -ano | findstr :3001

# Mata el proceso (reemplaza PID con el número mostrado)
taskkill /PID [PID] /F
```

### "No se puede acceder a http://localhost:5173"

- ✅ Verifica que el servidor Vite está corriendo (`npm run dev` en front-end)
- ✅ Asegúrate de usar Puerto 5173 o el que muestre en consola

### "Las tareas no se guardan"

- ✅ Verifica que el back-end esté corriendo en el puerto 3001
- ✅ Abre la consola del navegador (F12) para ver errores
- ✅ Comprueba que MongoDB esté funcionando

---

## 📝 Scripts disponibles

### Back-end

```bash
npm run dev    # Ejecuta el servidor con watch (auto-reinicia en cambios)
```

### Front-end

```bash
npm run dev    # Inicia servidor de desarrollo
npm run build  # Compila para producción
npm run lint   # Verifica errores de código
npm run preview # Vista previa de la compilación
```

---

## 🤝 Contribuciones

Este proyecto es educativo. Si deseas mejorar la aplicación:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -am 'Agrega mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo licencia ISC. Ver `package.json` para más detalles.

---

## 👨‍💻 Autor

Desarrollado como proyecto educativo en **TLP III (REACT NATIVE)**.

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa la sección de **Solución de problemas**
2. Verifica los logs en la consola del navegador (F12)
3. Comprueba que MongoDB y el back-end estén corriendo

---

## ✨ Características futuras

- 🔐 Autenticación de usuarios
- 📅 Fechas de vencimiento
- 🏷️ Categorías/etiquetas
- 🔍 Búsqueda y filtrado
- 📱 Aplicación móvil

---

**¡Bienvenido al Gestor de Tareas! Esperamos que sea útil para tu productividad.** 🚀
