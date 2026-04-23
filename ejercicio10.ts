interface Respuesta<T> {
    data: T;
    status: number;
}

const respuestaTexto: Respuesta<string> = {
    data: "Operación exitosa",
    status: 200
};

const respuestaNumero: Respuesta<number> = {
    data: 100,
    status: 200
};

console.log(respuestaTexto);
console.log(respuestaNumero);