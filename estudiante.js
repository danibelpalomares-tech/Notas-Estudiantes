class Estudiante {
    #cedula;
    #nombre;
    #apellido;
    #notas;

    constructor(cedula, nombre, apellido, notas = [0, 0, 0, 0]) {
        this.#cedula = cedula;
        this.#nombre = nombre;
        this.#apellido = apellido;
        this.#notas = notas;
    }

    get cedula() { return this.#cedula; }
    get nombre() { return this.#nombre; }
    get apellido() { return this.#apellido; }
    get notas() { return this.#notas; }

    get promedio() {
        const suma = this.#notas.reduce((a, b) => a + b, 0);
        return (suma / this.#notas.length).toFixed(2);
    }

    toJSON() {
        return {
            cedula: this.#cedula,
            nombre: this.#nombre,
            apellido: this.#apellido,
            notas: this.#notas,
            promedio: this.promedio
        };
    }
}

module.exports = Estudiante;