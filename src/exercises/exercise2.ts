export class Calculadora {
  public sumar(a: number, b: number): number {
    return a + b;
  }

  public restar(a: number, b: number): number {
    return a - b;
  }

  public multiplicar(a: number, b: number): number {
    return a * b;
  }

  public dividir(a: number, b: number): number {
    if (b === 0) throw new Error("No se puede dividir por cero");
    return a / b;
  }

  public potencia(base: number, exponente: number): number {
    return Math.pow(base, exponente);
  }

  public factorial(n: number): number {
    if (n < 0) throw new Error("Factorial no definido para negativos");
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }
}