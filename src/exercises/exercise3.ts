export class Cancion {
  private titulo: string;
  private genero: string;
  private autor: string;

  constructor(titulo: string, genero: string) {
    this.titulo = titulo;
    this.genero = genero;
    this.autor = "";
  }

  public setAutor(autor: string): void {
    this.autor = autor;
  }

  public getAutor(): string {
    return this.autor;
  }

  public mostrarDatos(): void {
    console.log(`Título: ${this.titulo}`);
    console.log(`Género: ${this.genero}`);
    console.log(`Autor: ${this.autor}`);
  }
}