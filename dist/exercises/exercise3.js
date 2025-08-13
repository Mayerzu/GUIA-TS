export class Cancion {
    constructor(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = "";
    }
    setAutor(autor) {
        this.autor = autor;
    }
    getAutor() {
        return this.autor;
    }
    mostrarDatos() {
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this.autor}`);
    }
}
//# sourceMappingURL=exercise3.js.map