export default class Cl_vPublicacionPlain {
    vista;
    inTitulo;
    inVistas;
    selTipo;
    inExtra;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("publicacion");
        this.inTitulo = document.getElementById("publicacion_inTitulo");
        this.inVistas = document.getElementById("publicacion_inVistas");
        this.selTipo = document.getElementById("publicacion_selTipo");
        this.inExtra = document.getElementById("publicacion_inExtra");
        this.btAceptar = document.getElementById("publicacion_btAceptar");
        this.btCancelar = document.getElementById("publicacion_btCancelar");
    }
    get titulo() {
        return this.inTitulo.value;
    }
    get vistas() {
        return +this.inVistas.value;
    }
    get tipo() {
        return this.selTipo.value;
    }
    get extra() {
        return +this.inExtra.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
