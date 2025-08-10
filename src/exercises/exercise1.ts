// Ejercicio 1: Clase CabeceraPagina
// Aplicamos encapsulamiento: atributos privados.

class CabeceraPagina {
  private titulo: string;
  private color: string;
  private fuente: string;
  private alineacion: string;

  constructor(titulo: string, color: string, fuente: string) {
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
    this.alineacion = "izquierda"; // Valor por defecto
  }

  // Método 1: Obtener propiedades básicas
  public obtenerPropiedades(): { titulo: string; color: string; fuente: string } {
    return {
      titulo: this.titulo,
      color: this.color,
      fuente: this.fuente,
    };
  }

  // Método 2: Definir alineación
  public definirAlineacion(alineacion: "izquierda" | "centrado" | "derecha"): void {
    this.alineacion = alineacion;
  }

  // Método 3: Imprimir todas las propiedades
  public imprimirPropiedades(): void {
    console.log(`Título: ${this.titulo}`);
    console.log(`Color: ${this.color}`);
    console.log(`Fuente: ${this.fuente}`);
    console.log(`Alineación: ${this.alineacion}`);
  }
}

// Prueba simple (puedes comentarla después)
const cabecera = new CabeceraPagina("Mi Página", "Azul", "Arial");
console.log(cabecera.obtenerPropiedades());
cabecera.definirAlineacion("centrado");
cabecera.imprimirPropiedades(); 
