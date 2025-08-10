 // Ejercicio 3: Clase Cancion
// Encapsulamiento con getter y setter para autor privado.

class Cancion {
  private titulo: string;
  private genero: string;
  private autor: string;

  constructor(titulo: string, genero: string) {
    this.titulo = titulo;
    this.genero = genero;
    this.autor = "Desconocido"; // Por defecto
  }

  // Getter para autor
  public getAutor(): string {
    return this.autor;
  }

  // Setter para autor
  public setAutor(autor: string): void {
    this.autor = autor;
  }

  // Mostrar datos
  public mostrarDatos(): void {
    console.log(`Título: ${this.titulo}`);
    console.log(`Género: ${this.genero}`);
    console.log(`Autor: ${this.autor}`);
  }
}

// Prueba simple
const cancion = new Cancion("Bohemian Rhapsody", "Rock");
cancion.setAutor("Queen");
cancion.mostrarDatos();