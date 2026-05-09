import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();  
app.use(express.json());
const arTareas = fs.readFileSync('./tareas.json');
const tareas = JSON.parse(arTareas);

app.get('/tareas', (req, res) => {
    res.send(tareas);
});

app.post('/tareas', (req, res) => {
    const nuevaTarea = {
        id: tareas.length +1,
        titulo: req.body.titulo,
        completada: false
    }
    tareas.push(nuevaTarea);
    guardarTareas();
    res.json(nuevaTarea);
});

app.put('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const actComple = req.body;
    const tarea = tareas.find((tarea) => tarea.id === Number(tareaId));
    if (tarea){
        tarea.titulo = actComple.titulo;
        tarea.completada = actComple.completada;
        guardarTareas();
        res.json({mensaje: 'Actualizado con exito', datos: tarea});
    }else{
        res.status(404).json({mensaje: 'Tarea no encontrada'});
    }
});

app.delete('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const tarea = tareas.findIndex((tarea) => tarea.id === Number(tareaId));
    if(tarea !== -1){
        tareas.splice(tarea, 1);    guardarTareas();
        res.json({mensaje: 'Eliminado con exito'});
    }else{
        res.status(404).json({mensaje: 'Tarea no encontrada'});
    }
});

function guardarTareas(){
    const texto = JSON.stringify(tareas);
    fs.writeFileSync('./tareas.json', texto);
}

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000')
});