# Sistema Automatizado DevOps - Calculadora Científica

**Autor:** Nain Burgos  
**Carrera:** Ingeniería Civil Informática (UNACH)  
**Asignatura:** DevOps  

---

## 1. Explicación del Pipeline CI/CD
El pipeline fue implementado mediante GitHub Actions para establecer un flujo de Integración Continua (CI). Está configurado para activarse con eventos `push` y `pull_request` en la rama `main`. El proceso se ejecuta en un entorno `ubuntu-latest` y consta de las siguientes etapas:
1. **Checkout del código:** Utiliza `actions/checkout@v3` para clonar el repositorio en el entorno virtual.
2. **Setup del entorno:** Configura Node.js en su versión 18.
3. **Instalación de dependencias:** Ejecuta `npm install` para preparar los paquetes de Node.
4. **Análisis de calidad de código (Linting):** Ejecuta ESLint (`npm run lint`) para asegurar que el código cumple con los estándares establecidos y no contiene errores de sintaxis o variables sin uso.
5. **Testing Automatizado:** Ejecuta pruebas funcionales mediante Jest (`npm run test`) para validar que las operaciones matemáticas del backend de la calculadora responden correctamente antes de dar el flujo por exitoso.

## 2. Explicación del Dockerfile
Se construyó un contenedor ligero para aislar la aplicación web, garantizando que se ejecute de manera idéntica en cualquier entorno. La estructura del `Dockerfile` es la siguiente:
* `FROM node:18`: Define la imagen base oficial de Node.js.
* `WORKDIR /app`: Establece el directorio de trabajo interno del contenedor.
* `COPY package*.json ./` y `RUN npm install`: Copia primero los manifiestos y descarga las dependencias. Esto es una buena práctica de Docker para aprovechar la caché de capas y acelerar futuras construcciones.
* `COPY . .`: Transfiere el código de la aplicación (incluyendo la interfaz `index.html` y la lógica `index.js`).
* `EXPOSE 3000`: Expone el puerto 3000 para permitir el acceso web a la interfaz gráfica.
* `CMD ["node", "index.js"]`: Define el comando de arranque del servidor cuando se instancie el contenedor.

## 3. Descripción de Herramientas Utilizadas
* **Docker:** Tecnología de contenedores utilizada para encapsular la aplicación, resolviendo problemas de compatibilidad y facilitando el despliegue.
* **GitHub Actions:** Plataforma de CI/CD para automatizar las pruebas y la validación del código en la nube.
* **Node.js:** Entorno de ejecución backend utilizado para levantar el servidor web y procesar la lógica de la aplicación.
* **Jest:** Framework empleado para construir las pruebas unitarias automatizadas.
* **ESLint:** Herramienta de análisis estático (linter) para identificar patrones problemáticos en el código JavaScript.

## 4. Aprendizajes y Dificultades Encontradas
Durante la implementación de este proyecto, logré comprender la importancia de automatizar flujos de trabajo, ya que permite detectar fallos antes de que lleguen a producción. Sin embargo, el proceso presentó desafíos técnicos importantes, específicamente en la etapa de validación de código del pipeline:

1. **Migración y compatibilidad de ESLint:** El pipeline falló inicialmente arrojando el error `ESLint couldn't find an eslint.config.(js|mjs|cjs) file`. Esto se debió a que la instalación por defecto descargó la versión 10.4.0 de ESLint, la cual depreció el antiguo formato `.eslintrc.json`. Tuve que investigar y migrar la configuración al nuevo formato de "Flat Config" (`eslint.config.js`).
2. **Rutas en el entorno virtual:** Al crear el nuevo archivo de configuración, lo guardé accidentalmente dentro del directorio `.github/workflows/`. Esto provocó un error de ruta (`Require stack...`) en GitHub Actions, ya que el comando `npm run lint` se ejecuta en la raíz del proyecto. El aprendizaje aquí fue entender mejor cómo se posiciona el entorno de ejecución del pipeline (runner) respecto a la estructura de carpetas.
3. **Módulos faltantes en CI:** Al usar la nueva configuración de ESLint, el pipeline arrojó un error `Cannot find module '@eslint/js'`. Comprendí que este nuevo formato requiere explícitamente ese paquete base, por lo que tuve que instalarlo como dependencia de desarrollo (`npm install --save-dev @eslint/js`) y actualizar el `package.json` para que GitHub Actions lo instalara correctamente.

La resolución de estos errores me permitió entender a profundidad cómo depurar (desbuggear) un entorno de Integración Continua leyendo los logs de la consola del servidor virtual, y cómo mantener las dependencias actualizadas.