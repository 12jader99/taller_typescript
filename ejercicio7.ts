interface Empleado {
    nombre: string;
    salario: number;
}

interface Empresa {
    empleados: Empleado[];
}

function mostrarEmpleados(empresa: Empresa): void {
    empresa.empleados.forEach(emp => console.log(emp.nombre));
}

const empresa1: Empresa = {
    empleados: [
        { nombre: "Carlos", salario: 1800 },
        { nombre: "Luisa", salario: 2200 }
    ]
};

mostrarEmpleados(empresa1);