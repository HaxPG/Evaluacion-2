const http = require('http');
const fs = require('fs');
const path = require('path');

// Mantenemos una función lógica en el backend para que nuestro Pipeline de Testing la evalúe
function operacionBackend(a, b, operador) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (operador) {
        case '+': return a + b;
        case '*': return a * b;
        case 'pow': return Math.pow(a, b);
        default: return 0;
    }
}

const server = http.createServer((req, res) => {
    // Cuando el navegador pida la raíz ('/'), le entregamos el HTML
    if (req.url === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error al cargar la interfaz');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404);
        res.end('Ruta no encontrada');
    }
});

// Iniciamos el servidor
if (require.main === module) {
    server.listen(3000, () => {
        console.log('Servidor corriendo en http://localhost:3000');
    });
}

module.exports = { server, operacionBackend }; 