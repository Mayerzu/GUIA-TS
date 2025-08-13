export class Cuenta {
  private nombre: string;
  private cantidad: number;
  private tipoCuenta: string;
  private numeroCuenta: string;

  constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.tipoCuenta = tipoCuenta;
    this.numeroCuenta = numeroCuenta;
  }

  public depositar(valor: number): string {
    if (valor < 5) {
      return "El valor a depositar debe ser mayor a $5.00";
    } else {
      this.cantidad += valor;
      return `Se ha depositado correctamente $${valor}. Saldo actual: $${this.cantidad}`;
    }
  }

  public retirar(valor: number): string {
    if (valor < 5) {
      return "El valor a retirar debe ser mayor a $5.00";
    } else if (this.cantidad < valor) {
      return "No hay nada en la cuenta";
    } else {
      this.cantidad -= valor;
      return `Se ha retirado $${valor}. Saldo actual: $${this.cantidad}`;
    }
  }

  public mostrarDatos(): void {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
    console.log(`Número de cuenta: ${this.numeroCuenta}`);
  }
}