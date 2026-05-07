const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'sistema_web'
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('Conectado a MySQL');
    }
});

app.get('/', (req, res) => {
    res.send(`
        <h2>Registro de Usuarios</h2>
        <form method="POST" action="/guardar">
            <input type="text" name="nombre" placeholder="Nombre" required><br><br>
            <input type="email" name="correo" placeholder="Correo" required><br><br>
            <button type="submit">Guardar</button>
        </form>
    `);
});

app.post('/guardar', (req, res) => {
    const { nombre, correo } = req.body;

    const sql = 'INSERT INTO usuarios(nombre, correo) VALUES (?, ?)';

    db.query(sql, [nombre, correo], (err, result) => {
        if (err) {
            console.log(err);
            res.send('Error');
        } else {
            res.send('Usuario guardado correctamente');
        }
    });
});

app.listen(3000, '0.0.0.0',  () => {
    console.log('Servidor ejecutandose en puerto 3000');
});
