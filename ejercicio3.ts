interface Persona {
    nombre: string;
    edad: number;
    saludar(): string;
}

const persona1: Persona = {
    nombre: "Jader",
    edad: 26,
    saludar() {
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`;
    }
};

console.log(persona1.saludar());