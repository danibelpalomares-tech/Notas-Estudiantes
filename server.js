const express = require('express');
const fs = require('fs');

const app = express();
let estudiantes = [];

// Funciones para leer y guardar en el JSON
function leerbd() {
    let textJson = fs.readFileSync("bd.json", "utf8");
    estudiantes = JSON.parse(textJson).estudiantes;
    return estudiantes;
}

function guardarbd() {
    let obj = JSON.stringify({ estudiantes: estudiantes }, null, 2);
    fs.writeFileSync("bd.json", obj);
}

// Configuración de Express y EJS
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// ==========================================
// RUTAS CRUD
// ==========================================

// 1. LEER (READ) - Pantalla principal con la lista de estudiantes
app.get('/', (req, res) => {
    leerbd();
    res.render('index', { estudiantes: estudiantes });
});

// 2. CREAR (INSERT) - Mostrar formulario y procesarlo
app.get('/nuevo-alumno', (req, res) => {
    res.render('formulario');
});

app.post('/guardar-alumno', (req, res) => {
    leerbd();
    const nuevoEstudiante = {
        ci: Number(req.body.ci),
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        nota1: Number(req.body.nota1),
        nota2: Number(req.body.nota2),
        nota3: Number(req.body.nota3),
        nota4: Number(req.body.nota4)
    };
    estudiantes.push(nuevoEstudiante);
    guardarbd();
    res.redirect('/'); // Volver al inicio tras guardar
});

// 3. ELIMINAR (DELETE) - Borrar por cédula
app.get('/eliminar/:ci', (req, res) => {
    leerbd();
    const ciEliminar = Number(req.params.ci);
    // Filtramos el arreglo para dejar todos menos el que queremos eliminar
    estudiantes = estudiantes.filter(e => e.ci !== ciEliminar);
    guardarbd();
    res.redirect('/');
});

// 4. ACTUALIZAR (UPDATE) - Mostrar formulario de edición y guardar cambios
app.get('/editar/:ci', (req, res) => {
    leerbd();
    const estudiante = estudiantes.find(e => e.ci === Number(req.params.ci));
    if (estudiante) {
        res.render('editar', { e: estudiante });
    } else {
        res.redirect('/');
    }
});

app.post('/actualizar-alumno/:ciVieja', (req, res) => {
    leerbd();
    const ciVieja = Number(req.params.ciVieja);
    const index = estudiantes.findIndex(e => e.ci === ciVieja);

    if (index !== -1) {
        estudiantes[index] = {
            ci: Number(req.body.ci),
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            nota1: Number(req.body.nota1),
            nota2: Number(req.body.nota2),
            nota3: Number(req.body.nota3),
            nota4: Number(req.body.nota4)
        };
        guardarbd();
    }
    res.redirect('/');
});

const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});