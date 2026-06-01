const fs = require('fs');
const Estudiante = require('./estudiante');

const ARCHIVO = './bd.json';

const database = {
    leer() {
        if (!fs.existsSync(ARCHIVO)) return [];
        const data = JSON.parse(fs.readFileSync(ARCHIVO, 'utf-8'));
        // Re-instanciamos como objetos de la clase Estudiante
        return data.map(e => new Estudiante(e.cedula, e.nombre, e.apellido, e.notas));
    },

    guardar(estudiantes) {
        const data = estudiantes.map(e => e.toJSON());
        fs.writeFileSync(ARCHIVO, JSON.stringify(data, null, 2));
    }
};

module.exports = database;