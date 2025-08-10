 // Ejercicio 2: Clase Calculadora
// Métodos públicos para operaciones matemáticas.

class Calculadora {
  // Sumar
  public sumar(a: number, b: number): number {
    return a + b;
  }

  // Restar
  public restar(a: number, b: number): number {
    return a - b;
  }

  // Multiplicar
  public multiplicar(a: number, b: number): number {
    return a * b;
  }

  // Dividir (con validación)
  public dividir(a: number, b: number): number {
    if (b === 0) throw new Error("No se puede dividir por cero");
    return a / b;
  }

  // Potencia
  public potencia(base: number, exponente: number): number {
    return Math.pow(base, exponente);
  }

  // Factorial (recursivo, con validación)
  public factorial(n: number): number {
    if (n < 0) throw new Error("El factorial no está definido para números negativos");
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }
}

// Prueba simple
const calc = new Calculadora();
console.log(`Suma: ${calc.sumar(5, 3)}`); // 8
console.log(`Factorial: ${calc.factorial(5)}`); // 120
