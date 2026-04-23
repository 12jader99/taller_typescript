class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(cantidad: number): void {
        this.saldo += cantidad;
        console.log(`Saldo actual: ${this.saldo}`);
    }

    retirar(cantidad: number): void {
        if (this.saldo - cantidad >= 0) {
            this.saldo -= cantidad;
            console.log(`Retiro exitoso. Saldo actual: ${this.saldo}`);
        } else {
            console.log("No hay saldo suficiente");
        }
    }
}

const cuenta = new CuentaBancaria(500);
cuenta.depositar(200);
cuenta.retirar(100);