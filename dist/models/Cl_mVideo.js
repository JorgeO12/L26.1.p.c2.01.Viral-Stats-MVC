import Cl_mPublicacion from "./Cl_mPublicacion.js";
export default class Cl_mVideo extends Cl_mPublicacion {
    _duracion;
    // 1. Pedimos los datos en un sobre
    constructor({ titulo, vistas, duracion }) {
        // 2. Le mandamos un sobre al padre con su respectiva etiqueta
        super({ titulo: titulo, vistas: vistas, tipo: "Video" });
        this._duracion = duracion;
    }
    set duracion(duracion) {
        this._duracion = duracion;
    }
    get duracion() {
        return this._duracion;
    }
    calcPuntosImpacto() {
        return this.vistas + (this.duracion * 0.1);
    }
}
