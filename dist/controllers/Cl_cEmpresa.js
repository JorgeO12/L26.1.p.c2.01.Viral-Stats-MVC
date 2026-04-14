import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cPublicacion;
    constructor(vistaEmpresa, controladorPublicacion) {
        this.vEmpresa = vistaEmpresa;
        this.cPublicacion = controladorPublicacion;
        this.vEmpresa.onAgregar(() => this.procesarPublicacion());
    }
    procesarPublicacion() {
        this.cPublicacion.solicitarPublicacion((publicacion) => {
            if (publicacion !== null) {
                // Adentro de solicitarPublicacion en Cl_cEmpresa.ts
                console.log("--- DEBUG ---");
                console.log("Título:", publicacion.titulo);
                console.log("Vistas:", publicacion.vistas);
                console.log("Puntos:", publicacion.calcPuntosImpacto());
                this.mEmpresa.procesarPublicacion(publicacion);
                this.vEmpresa.reportar({ totalPuntos: this.mEmpresa.totalPuntosSemana, tipoGanador: this.mEmpresa.tipoMayorImpacto });
            }
        });
    }
}
