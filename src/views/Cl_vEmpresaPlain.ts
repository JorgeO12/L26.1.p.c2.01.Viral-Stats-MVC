import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaPlain implements I_vEmpresa {
  vista: HTMLElement;
  lblTotalPuntos: HTMLElement;
  lblTipoGanador: HTMLElement;
  btAgregar: HTMLButtonElement;

  constructor() {
    // La caja principal que contiene el reporte
    this.vista = document.getElementById("empresa") as HTMLElement;

    // Etiquetas para mostrar resultados
    this.lblTotalPuntos = document.getElementById("empresa_lblTotalPuntos") as HTMLElement;
    this.lblTipoGanador = document.getElementById("empresa_lblTipoGanador") as HTMLElement;

    // El botón para abrir el formulario de nueva publicación
    this.btAgregar = document.getElementById("empresa_btAgregar") as HTMLButtonElement;
  }

  // Se encarga de pintar los resultados en el HTML
  reportar({totalPuntos,tipoGanador,}: {totalPuntos: number;tipoGanador: string;}): void {
    this.lblTotalPuntos.innerHTML = totalPuntos.toFixed(1);
    this.lblTipoGanador.innerHTML = tipoGanador;
  }

  onAgregar(callback: () => void): void {
    this.btAgregar.onclick = callback;
  }

  // Métodos para prender y apagar la pantalla
  mostrar(): void {
    if (this.vista) this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista) this.vista.hidden = true;
  }
}