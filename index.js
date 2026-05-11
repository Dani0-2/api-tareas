import express from 'express';
import fs from 'fs';
import path from 'path';
import db from './database.js';

const app = express();  
app.use(express.json());


app.get('/tareas', (req, res) => {
    const tareas = db.prepare('SELECT * FROM tareas').all();
    const tareasFormateadas = tareas.map(tarea => ({
        ...tarea,
        completada: tarea.completada === 1
    }));
    res.send(tareasFormateadas);
});

app.post('/tareas', (req, res) => {
    const {titulo} = req.body;
    const resultado = db.prepare('INSERT INTO tareas (titulo, completada) VALUES (?, ?)').run(titulo, 0);
    res.json({
        id:resultado.lastInsertRowid,
        titulo: titulo,
        completada: false
    });
});

app.put('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const actComple = req.body;
    const completada = actComple.completada ? 1:0;
    const tareaNueva = db.prepare('UPDATE tareas SET titulo = ?, completada = ? WHERE id = ?').run(actComple.titulo, completada, tareaId);
    res.json({mensaje: 'Tarea actualizada'});
});

app.delete('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const bor = db.prepare('DELETE FROM tareas WHERE id = ?').run(tareaId);
    res.json({mensaje: 'Eliminada con exito'});
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000')
});