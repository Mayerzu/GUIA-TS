// Ejercicio 5: Clase abstracta Persona y herencia en Empleado
// Abstracción y herencia.

abstract class Persona {
  protected nombre: string;
  protected apellido: string;
  protected direccion: string;
  protected telefono: string;
  protected edad: number;

  constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.direccion = direccion;
    this.telefono = telefono;
    this.edad = edad;
  }

  // Verificar mayor de edad
  public esMayorDeEdad(): void {
    if (this.edad >= 18) {
      console.log(`${this.nombre} es mayor de edad.`);
    } else {
      console.log(`${this.nombre} no es mayor de edad.`);
    }
  }

  // Método abstracto (polimorfismo)
  abstract mostrarDatos(): void;
}

class Empleado extends Persona {
  private sueldo: number;

  constructor(
    nombre: string,
    apellido: string,
    direccion: string,
    telefono: string,
    edad: number,
    sueldo: number
  ) {
    super(nombre, apellido, direccion, telefono, edad);
    this.sueldo = sueldo;
  }

  // Cargar sueldo
  public cargarSueldo(sueldo: number): void {
    this.sueldo = sueldo;
    console.log(`Sueldo actualizado: $${this.sueldo}`);
  }

  // Imprimir sueldo
  public imprimirSueldo(): void {
    console.log(`Sueldo: $${this.sueldo}`);
  }

  // Implementar método abstracto
  public mostrarDatos(): void {
    console.log(`Nombre: ${this.nombre} ${this.apellido}`);
    console.log(`Dirección: ${this.direccion}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Edad: ${this.edad}`);
    this.imprimirSueldo();
  }
}

// Prueba simple
const empleado = new Empleado("Ana", "Gómez", "Calle 123", "555-1234", 25, 1500);
empleado.mostrarDatos();
empleado.esMayorDeEdad();
empleado.cargarSueldo(2000);
