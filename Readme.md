# Sistema Automatizado DevOps 🚀

**Universidad Adventista de Chile (UNACH)**[cite: 1]
**Carrera:** Ingeniería Civil Informática
**Asignatura:** DevOps
**Estudiante:** Nain Felipe Burgos Ortiz
**Fecha:** 09/06/2026

---

## 📌 Descripción del Proyecto
Este repositorio contiene la implementación de una arquitectura DevOps funcional utilizando servicios cloud de AWS. El proyecto consiste en el despliegue automatizado de una Aplicación de Promedio Ponderado (desarrollada en Node.js), integrando contenedores Docker, pruebas automatizadas y un pipeline de CI/CD.

## ⚙️ Arquitectura y Proceso de Implementación

El flujo de trabajo se dividió en las siguientes fases:

1. **Gestión y Calidad de Código Local:**
   - Se configuró el repositorio en GitHub.
   - Se implementaron herramientas de calidad de código: **ESLint** y **Prettier** para estandarizar la sintaxis.
   - Se integró **Jest** para la ejecución de pruebas funcionales automatizadas.

2. **Dockerización (Contenedores):**
   - Se creó un archivo `Dockerfile` basado en `node:18-alpine` para construir una imagen ligera de la aplicación.
   - Se implementó `docker-compose.yml` para gestionar la arquitectura del contenedor, exponiendo el servicio en el puerto 3000.

3. **Integración y Despliegue Continuo (CI/CD):**
   - Se configuró **GitHub Actions** (`pipeline.yml`).
   - El pipeline automatiza: la instalación de dependencias (`npm install`), validación de linter, ejecución de pruebas (`npm test`) y la construcción de la imagen Docker ante cada push a la rama `main`.

4. **Despliegue en la Nube (AWS):**
   - Se levantó una instancia **EC2** (Ubuntu) en AWS Academy.
   - Se configuraron los *Security Groups* justificando los accesos: Puerto 22 (administración SSH), Puerto 80 (tráfico web) y Puerto 3000 (acceso específico al contenedor Node.js).
   - Se clonó el repositorio en la instancia y se levantó el servicio utilizando Docker Compose en segundo plano (`-d`).

---

## 🛠️ Problemas Encontrados y Soluciones (Troubleshooting)

Durante el desarrollo y despliegue, se presentaron los siguientes desafíos técnicos que fueron resueltos exitosamente:

### 1. Conflicto de Credenciales en Terminal AWS
* **Problema:** Al intentar acceder a la terminal de la instancia EC2 desde la consola del navegador, el acceso fue denegado o presentaba errores de conexión.
* **Causa:** El entorno de AWS Academy estaba generando un conflicto debido a un inicio de sesión previo con una cuenta errónea o expirada en el Sandbox.
* **Solución:** Se verificó el uso de la cuenta correcta (`173498-7`) en el laboratorio actual, se reinició la sesión del *Sandbox Environment* y se utilizó la herramienta "EC2 Instance Connect" directamente desde la consola gráfica (AWS Management Console) para establecer una conexión SSH limpia.

### 2. Error de "Command not found" y Archivos Faltantes en Docker Compose
* **Problema:** Al ejecutar el comando para levantar los contenedores en la instancia EC2, el sistema arrojó errores indicando que no encontraba el archivo de configuración (`no configuration file provided: not found`).
* **Causa:** Aunque los archivos `Dockerfile` y `docker-compose.yml` habían sido creados y probados localmente, el repositorio clonado en el servidor EC2 estaba desactualizado. Faltaba sincronizar los últimos commits realizados en la máquina local.
* **Solución:** Se identificó la falta de sincronización, se ejecutó un `git pull` en la terminal de AWS para descargar los últimos cambios de la rama `main`, y posteriormente el comando `sudo docker compose up -d --build` se ejecutó sin problemas, levantando la aplicación correctamente.

---

## 📸 Evidencias del Despliegue

A continuación se presentan las evidencias del entorno de desarrollo, el servidor operativo y la aplicación en producción:

### 1. Entorno de Desarrollo y Pipeline (Visual Studio Code / GitHub)
*(Espacio para captura mostrando tu código en VS Code o el Pipeline en verde en GitHub)*
![Entorno VS Code](./imagen/Prueba%203.png)

### 2. Terminal del Servidor EC2 (Contenedor Activo)
*(Espacio para captura de la consola negra de AWS mostrando el comando `sudo docker ps`)*
![Terminal CMD AWS](./imagen/Prueba%201.png)

### 3. Aplicación Desplegada y Funcional
*(Espacio para captura del navegador mostrando tu IP pública de AWS y la calculadora funcionando)*
![App Funcionando](./imagen/Prueba%202.png)