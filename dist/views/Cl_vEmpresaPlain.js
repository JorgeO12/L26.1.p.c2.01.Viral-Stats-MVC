export default class Cl_vEmpresaPlain {
    vista;
    lblTotalPuntos;
    lblTipoGanador;
    btAgregar;
    constructor() {
        // La caja principal que contiene el reporte
        this.vista = document.getElementById("empresa");
        // Etiquetas para mostrar resultados
        this.lblTotalPuntos = document.getElementById("empresa_lblTotalPuntos");
        this.lblTipoGanador = document.getElementById("empresa_lblTipoGanador");
        // El botón para abrir el formulario de nueva publicación
        this.btAgregar = document.getElementById("empresa_btAgregar");
    }
    // Se encarga de pintar los resultados en el HTML
    reportar({ totalPuntos, tipoGanador, }) {
        this.lblTotalPuntos.innerHTML = totalPuntos.toFixed(1);
        this.lblTipoGanador.innerHTML = tipoGanador;
    }
    onAgregar(callback) {
        this.btAgregar.onclick = callback;
    }
    // Métodos para prender y apagar la pantalla
    mostrar() {
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
}
