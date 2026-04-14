import Cl_mPublicacion from "./Cl_mPublicacion.js";

export default class Cl_mVideo extends Cl_mPublicacion {
    private _duracion: number;

    // 1. Pedimos los datos en un sobre
    constructor({ titulo, vistas, duracion }: { titulo: string; vistas: number; duracion: number }) {
        // 2. Le mandamos un sobre al padre con su respectiva etiqueta
        super({ titulo: titulo, vistas: vistas, tipo: "Video" }); 
        
        this._duracion = duracion;
    }

    set duracion(duracion: number) {
        this._duracion = duracion;
    }

    get duracion(): number {
        return this._duracion;
    }

    calcPuntosImpacto(): number {
        return this.vistas + (this.duracion * 0.1);
    }
}