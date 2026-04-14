export default class Cl_mPublicacion {
    _titulo;
    _vistas;
    _tipo;
    // 1. Abrimos el sobre con {} y definimos los tipos con {}
    constructor({ titulo, vistas, tipo = "Desconocido" }) {
        this._titulo = titulo;
        this._vistas = vistas;
        this._tipo = tipo;
    }
    set titulo(titulo) {
        this._titulo = titulo;
    }
    set vistas(vistas) {
        this._vistas = vistas;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get titulo() {
        return this._titulo;
    }
    get vistas() {
        return this._vistas;
    }
    get tipo() {
        return this._tipo;
    }
    calcPuntosImpacto() {
        return 0;
    }
}
