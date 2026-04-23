function sumarArreglo(numeros: number[]): number {
    return numeros.reduce((total, num) => total + num, 0);
}

console.log(sumarArreglo([10, 20, 30])); // 60