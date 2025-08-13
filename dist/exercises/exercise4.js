export class Cuenta {
    constructor(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    depositar(valor) {
        if (valor < 5) {
            return "El valor a depositar debe ser mayor a $5.00";
        }
        else {
            this.cantidad += valor;
            return `Se ha depositado correctamente $${valor}. Saldo actual: $${this.cantidad}`;
        }
    }
    retirar(valor) {
        if (valor < 5) {
            return "El valor a retirar debe ser mayor a $5.00";
        }
        else if (this.cantidad < valor) {
            return "No hay nada en la cuenta";
        }
        else {
            this.cantidad -= valor;
            return `Se ha retirado $${valor}. Saldo actual: $${this.cantidad}`;
        }
    }
    mostrarDatos() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
        console.log(`Número de cuenta: ${this.numeroCuenta}`);
    }
}
//# sourceMappingURL=exercise4.js.map