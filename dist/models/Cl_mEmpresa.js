export default class Cl_mEmpresa {
    _acPuntosVideo = 0;
    _acPuntosImagen = 0;
    // El gerente procesa cualquier publicación que le manden
    procesarPublicacion(p) {
        // Lee la etiqueta directamente gracias a tu diseño
        if (p.tipo === "Video") {
            this._acPuntosVideo += p.calcPuntosImpacto();
        }
        else if (p.tipo === "Imagen") {
            this._acPuntosImagen += p.calcPuntosImpacto();
        }
    }
    get totalPuntosSemana() {
        return this._acPuntosVideo + this._acPuntosImagen;
    }
    get tipoMayorImpacto() {
        if (this._acPuntosVideo > this._acPuntosImagen) {
            return "Videos";
        }
        else if (this._acPuntosImagen > this._acPuntosVideo) {
            return "Imágenes";
        }
        else {
            return "Empate";
        }
    }
}
