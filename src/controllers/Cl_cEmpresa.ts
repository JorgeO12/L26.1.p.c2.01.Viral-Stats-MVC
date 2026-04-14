import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";
import Cl_cPublicacion from "./Cl_cPublicacion.js";

export default class Cl_cEmpresa {
  private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
  private vEmpresa: I_vEmpresa;
  private cPublicacion: Cl_cPublicacion;

  
  constructor(vistaEmpresa: I_vEmpresa, controladorPublicacion: Cl_cPublicacion) {
    this.vEmpresa = vistaEmpresa;
    this.cPublicacion = controladorPublicacion;

    this.vEmpresa.onAgregar(() => this.procesarPublicacion());
  }

  private procesarPublicacion() {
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