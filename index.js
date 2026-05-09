import express from 'express';

const app = express();  
app.use(express.json());

let tareas = [
    {id: 1, titulo: 'Mi primera tarea', completada: false},
    {id: 2, titulo: 'Mi segunda tarea', completada: false}
]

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
    res.json(nuevaTarea);
});

app.put('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const actComple = req.body;
    const tarea = tareas.find((tarea) => tarea.id === Number(tareaId));
    if (tarea){
        tarea.titulo = actComple.titulo;
        tarea.completada = actComple.completada;
        res.json({mensaje: 'Actualizado con exito', datos: tarea});
    }else{
        res.status(404).json({mensaje: 'Tarea no encontrada'});
    }
});

app.delete('/tareas/:id', (req, res) => {
    const tareaId = req.params.id;
    const tarea = tareas.findIndex((tarea) => tarea.id === Number(tareaId));
    if(tarea !== -1){
        tareas.splice(tarea, 1);
        res.json({mensaje: 'Eliminado con exito'});
    }else{
        res.status(404).json({mensaje: 'Tarea no encontrada'});
    }
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000')
});