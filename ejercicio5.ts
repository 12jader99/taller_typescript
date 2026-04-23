interface Empleado {
    nombre: string;
    salario: number;
}

function evaluarSalario(empleado: Empleado): string {
    if (empleado.salario > 2000) {
        return `${empleado.nombre} tiene salario alto`;
    } else {
        return `${empleado.nombre} tiene salario bajo`;
    }
}

console.log(evaluarSalario({ nombre: "Ana", salario: 2500 }));