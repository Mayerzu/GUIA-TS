export class CabeceraPagina {
    constructor(titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
        this.alineacion = "izquierda";
    }
    obtenerPropiedades() {
        return {
            titulo: this.titulo,
            color: this.color,
            fuente: this.fuente,
        };
    }
    definirAlineacion(alineacion) {
        this.alineacion = alineacion;
    }
    imprimirPropiedades() {
        console.log(`Título: ${this.titulo}`);
        console.log(`Color: ${this.color}`);
        console.log(`Fuente: ${this.fuente}`);
        console.log(`Alineación: ${this.alineacion}`);
    }
    generarHTML() {
        let align;
        if (this.alineacion === "izquierda") {
            align = "left";
        }
        else if (this.alineacion === "centrado") {
            align = "center";
        }
        else if (this.alineacion === "derecha") {
            align = "right";
        }
        return `<h1 style="color: ${this.color}; font-family: ${this.fuente}; text-align: ${align};">${this.titulo}</h1>`;
    }
}
//# sourceMappingURL=exercise1.js.map