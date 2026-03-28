const http = require('http');

const server = http.createServer((req, res) => {

    // Ruta principal
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Pagina Principal</h1>');
    } 
    
    // Ruta about
    else if (req.url === '/about') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Acerca de</h1>');
    } 
    
    // Ruta contact
    else if (req.url === '/contact') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Contacto</h1>');
    }

    // 🔹 NUEVO: Ruta services
    else if (req.url === '/services') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <h1>Servicios</h1>
            <ul>
                <li>Desarrollo Web</li>
                <li>Soporte Técnico</li>
                <li>Consultoría</li>
            </ul>
        `);
    }

    // 🔹 NUEVO: Ruta error (500)
    else if (req.url === '/error') {
        res.writeHead(500, {'Content-Type': 'text/html'});
        res.end('<h1>Error 500 - Error interno del servidor</h1>');
    }

    // Ruta no encontrada (404)
    else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h1>Error 404 - Página no encontrada</h1>');
    }

});

// Puerto
server.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});