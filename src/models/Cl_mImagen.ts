import Cl_mPublicacion from "./Cl_mPublicacion.js";

export default class Cl_mImagen extends Cl_mPublicacion {
    private _compartidas: number;

    constructor({ titulo, vistas, compartidas }: { titulo: string; vistas: number; compartidas: number }) {
        // Le mandamos el sobre al padre
        super({ titulo: titulo, vistas: vistas, tipo: "Imagen" });
        this._compartidas = compartidas;
    }

    set compartidas(compartidas: number) {
        this._compartidas = compartidas;
    }

    get compartidas(): number {
        return this._compartidas;
    }

    calcPuntosImpacto(): number {
        return this.vistas + (this.compartidas * 8);
    }
}