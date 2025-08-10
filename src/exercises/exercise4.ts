 // Ejercicio 4: Clase Cuenta
// Encapsulamiento y validaciones en métodos.

class Cuenta {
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

  // Depositar con validación
  public depositar(cantidad: number): void {
    if (cantidad < 5) {
      console.log("El valor a depositar debe ser mayor a $5.00");
    } else {
      this.cantidad += cantidad;
      console.log(`Se ha depositado correctamente $${cantidad}. Saldo actual: $${this.cantidad}`);
    }
  }

  // Retirar con validaciones
  public retirar(valor: number): void {
    if (valor < 5) {
      console.log("El valor a retirar debe ser mayor a $5.00");
    } else if (this.cantidad < valor) {
      console.log("No hay suficiente saldo en la cuenta");
    } else {
      this.cantidad -= valor;
      console.log(`Se ha retirado $${valor}. Saldo actual: $${this.cantidad}`);
    }
  }

  // Mostrar datos
  public mostrarDatos(): void {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
    console.log(`Número de cuenta: ${this.numeroCuenta}`);
    console.log(`Saldo: $${this.cantidad}`);
  }
}

// Prueba simple
const cuenta = new Cuenta("Juan Pérez", 100, "Ahorros", "123456789");
cuenta.mostrarDatos();
cuenta.depositar(10);
cuenta.retirar(20);