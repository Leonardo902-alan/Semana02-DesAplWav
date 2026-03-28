const http = require('http');
const fs = require('fs');
const handlebars = require('handlebars');

const server = http.createServer((req, res) => {

    // 🔹 HOME
    if (req.url === '/') {

        const file = fs.readFileSync('./views/home.hbs', 'utf-8');
        const template = handlebars.compile(file);

        const data = {
            title: 'Inicio',
            welcomeMessage: 'Bienvenido al servidor',
            day: new Date().toLocaleDateString(),
            students: ['Juan', 'Ana', 'Luis']
        };

        const html = template(data);

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
    }

    // 🔹 ABOUT
    else if (req.url === '/about') {

        const file = fs.readFileSync('./views/about.hbs', 'utf-8');
        const template = handlebars.compile(file);

        const html = template();

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
    }

    // 🔹 STUDENTS
    else if (req.url === '/students') {

        const file = fs.readFileSync('./views/students.hbs', 'utf-8');
        const template = handlebars.compile(file);

        const students = [
            { name: 'Juan', grade: 18, aprobado: true },
            { name: 'Ana', grade: 14, aprobado: false },
            { name: 'Luis', grade: 17, aprobado: true }
        ];

        const html = template({ students });

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
    }

    // 🔹 404
    else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h1>Error 404 - Página no encontrada</h1>');
    }

});

server.listen(3000, () => {
    console.log('Servidor con Handlebars corriendo en http://localhost:3000');
});