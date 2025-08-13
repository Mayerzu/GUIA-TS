export class CabeceraPagina {
  private titulo: string;
  private color: string;
  private fuente: string;
  private alineacion: string;

  constructor(titulo: string, color: string, fuente: string) {
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
    this.alineacion = "izquierda";
  }

  public obtenerPropiedades(): { titulo: string; color: string; fuente: string } {
    return {
      titulo: this.titulo,
      color: this.color,
      fuente: this.fuente,
    };
  }

  public definirAlineacion(alineacion: "izquierda" | "centrado" | "derecha"): void {
    this.alineacion = alineacion;
  }

  public imprimirPropiedades(): void {
    console.log(`Título: ${this.titulo}`);
    console.log(`Color: ${this.color}`);
    console.log(`Fuente: ${this.fuente}`);
    console.log(`Alineación: ${this.alineacion}`);
  }

  public generarHTML(): string {
    let align;
    if (this.alineacion === "izquierda") {
      align = "left";
    } else if (this.alineacion === "centrado") {
      align = "center";
    } else if (this.alineacion === "derecha") {
      align = "right";
    }
    return `<h1 style="color: ${this.color}; font-family: ${this.fuente}; text-align: ${align};">${this.titulo}</h1>`;
  }
}