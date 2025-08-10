import { CabeceraPagina } from './exercises/exercise1';
import { Calculadora } from './exercises/exercise2';
import { Cancion } from './exercises/exercise3';
import { Cuenta } from './exercises/exercise4';
import { Empleado } from './exercises/exercise5';

console.log("=== Ejercicio 1 ===");
const cabecera = new CabeceraPagina("Mi Página", "Azul", "Arial");
cabecera.definirAlineacion("centrado");
cabecera.imprimirPropiedades();

console.log("\n=== Ejercicio 2 ===");
const calc = new Calculadora();
console.log(`Suma: ${calc.sumar(5, 3)}`);
console.log(`Factorial: ${calc.factorial(5)}`);

console.log("\n=== Ejercicio 3 ===");
const cancion = new Cancion("Bohemian Rhapsody", "Rock");
cancion.setAutor("Queen");
cancion.mostrarDatos();

console.log("\n=== Ejercicio 4 ===");
const cuenta = new Cuenta("Juan Pérez", 100, "Ahorros", "123456789");
cuenta.depositar(10);
cuenta.retirar(20);

console.log("\n=== Ejercicio 5 ===");
const empleado = new Empleado("Ana", "Gómez", "Calle 123", "555-1234", 25, 1500);
empleado.mostrarDatos();
empleado.esMayorDeEdad();