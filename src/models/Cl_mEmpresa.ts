import Cl_mPublicacion from "./Cl_mPublicacion.js";

export default class Cl_mEmpresa {
    private _acPuntosVideo: number = 0;
    private _acPuntosImagen: number = 0;

    // El gerente procesa cualquier publicación que le manden
    procesarPublicacion(p: Cl_mPublicacion): void {
        // Lee la etiqueta directamente gracias a tu diseño
        if (p.tipo === "Video") {
            this._acPuntosVideo += p.calcPuntosImpacto();
        } else if (p.tipo === "Imagen") {
            this._acPuntosImagen += p.calcPuntosImpacto();
        }
    }

    get totalPuntosSemana(): number {
        return this._acPuntosVideo + this._acPuntosImagen;
    }

    get tipoMayorImpacto(): string {
        if (this._acPuntosVideo > this._acPuntosImagen) {
            return "Videos";
        } else if (this._acPuntosImagen > this._acPuntosVideo) {
            return "Imágenes";
        } else {
            return "Empate";
        }
    }
}