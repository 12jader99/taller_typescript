interface Producto {
    nombre: string;
    precio: number;
}

const productos: Producto[] = [
    { nombre: "Teclado", precio: 40 },
    { nombre: "Mouse", precio: 60 },
    { nombre: "Monitor", precio: 150 }
];

const productosCaros = productos.filter(producto => producto.precio > 50);

console.log(productosCaros);