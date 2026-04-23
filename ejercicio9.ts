class Estudiante {
    constructor(public nombre: string, public nota: number) {}

    verificarAprobacion(): string {
        if (this.nota >= 3) {
            return `${this.nombre} aprobó`;
        } else {
            return `${this.nombre} no aprobó`;
        }
    }
}

const estudiante1 = new Estudiante("Jader", 4);
console.log(estudiante1.verificarAprobacion());