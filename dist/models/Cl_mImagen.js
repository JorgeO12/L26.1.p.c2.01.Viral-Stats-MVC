import Cl_mPublicacion from "./Cl_mPublicacion.js";
export default class Cl_mImagen extends Cl_mPublicacion {
    _compartidas;
    constructor({ titulo, vistas, compartidas }) {
        // Le mandamos el sobre al padre
        super({ titulo: titulo, vistas: vistas, tipo: "Imagen" });
        this._compartidas = compartidas;
    }
    set compartidas(compartidas) {
        this._compartidas = compartidas;
    }
    get compartidas() {
        return this._compartidas;
    }
    calcPuntosImpacto() {
        return this.vistas + (this.compartidas * 8);
    }
}
