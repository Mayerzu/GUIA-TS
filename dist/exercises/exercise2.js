export class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0)
            throw new Error("No se puede dividir por cero");
        return a / b;
    }
    potencia(base, exponente) {
        return Math.pow(base, exponente);
    }
    factorial(n) {
        if (n < 0)
            throw new Error("Factorial no definido para negativos");
        if (n === 0 || n === 1)
            return 1;
        return n * this.factorial(n - 1);
    }
}
//# sourceMappingURL=exercise2.js.map