const express = require('express');
const fs = require('fs');
const Estudiante = require('./estudiante');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const ARCHIVO = './bd.json';

// Funciones globales de base de datos
function leerBD() {
    if (!fs.existsSync(ARCHIVO)) return [];
    const data = JSON.parse(fs.readFileSync(ARCHIVO, 'utf-8'));
    return data.map(e => new Estudiante(e.cedula, e.nombre, e.apellido, e.notas));
}

function guardarBD(estudiantes) {
    const data = estudiantes.map(e => e.toJSON());
    fs.writeFileSync(ARCHIVO, JSON.stringify(data, null, 2));
}

// 1. RUTA: Inicio
app.get('/', (req, res) => {
    res.render('index');
});

// 2. RUTA: Ver Lista (READ)
app.get('/estudiantes', (req, res) => {
    const alumnos = leerBD();
    res.render('lista', { alumnos });
});

// 3. RUTA: Formulario de Registro
app.get('/nuevo', (req, res) => {
    res.render('formulario');
});

// 4. RUTA: Guardar nuevo (CREATE)
app.post('/guardar', (req, res) => {
    let { cedula, nombre, apellido, n1, n2, n3, n4 } = req.body;
    let estudiantes = leerBD();
    
    const ci = Number(cedula);
    const notas = [Number(n1), Number(n2), Number(n3), Number(n4)];

    // Validación de Cédula Duplicada
    if (estudiantes.find(e => e.cedula === ci)) {
        return res.render('error', { 
            mensaje: "Error detectado por su cédula: El alumno ya existe en el sistema.", 
            urlVolver: "/nuevo" 
        });
    }

    // Validación de Rango de Notas
    if (notas.some(n => n < 0 || n > 20)) {
        return res.render('error', { 
            mensaje: "Las calificaciones introducidas no son válidas. Deben estar estrictamente entre 0 y 20.", 
            urlVolver: "/nuevo" 
        });
    }

    const nuevoAlumno = new Estudiante(ci, nombre, apellido, notas);
    estudiantes.push(nuevoAlumno);
    guardarBD(estudiantes);

    res.redirect('/estudiantes');
});

// 5. RUTA: Formulario de Edición
app.get('/editar/:cedula', (req, res) => {
    const estudiantes = leerBD();
    const alumno = estudiantes.find(e => e.cedula == req.params.cedula);
    if (alumno) {
        res.render('editar', { alumno });
    } else {
        res.send("<h1>Estudiante no encontrado</h1>");
    }
});

// 6. RUTA: Procesar Edición (UPDATE)
app.post('/actualizar', (req, res) => {
    let { cedula, nombre, apellido, n1, n2, n3, n4 } = req.body;
    let estudiantes = leerBD();
    
    const indice = estudiantes.findIndex(e => e.cedula == cedula);
    
    if (indice !== -1) {
        const notas = [Number(n1), Number(n2), Number(n3), Number(n4)];
        
       if (notas.some(n => n < 0 || n > 20)) {
            return res.render('error', { 
                mensaje: "Las notas de actualización deben estar entre 0 y 20.", 
                urlVolver: "/editar/" + cedula 
            });
        }

        estudiantes[indice] = new Estudiante(Number(cedula), nombre, apellido, notas);
        guardarBD(estudiantes);
        res.redirect('/estudiantes');
    } else {
        res.send("<h1>Error al actualizar</h1>");
    }
});

// 7. RUTA: Borrar (DELETE)
app.get('/eliminar/:cedula', (req, res) => {
    let estudiantes = leerBD();
    estudiantes = estudiantes.filter(e => e.cedula != req.params.cedula);
    guardarBD(estudiantes);
    res.redirect('/estudiantes');
});

app.listen(3000, () => console.log("Servidor encendido en http://localhost:3000"));