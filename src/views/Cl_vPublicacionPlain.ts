import { I_vPublicacion } from "../interfaces/I_vPublicacion.js";

export default class Cl_vPublicacionPlain implements I_vPublicacion {
  vista: HTMLElement;
  inTitulo: HTMLInputElement;
  inVistas: HTMLInputElement;
  selTipo: HTMLSelectElement;
  inExtra: HTMLInputElement;
  btAceptar: HTMLButtonElement;
  btCancelar: HTMLButtonElement;

  constructor() {
    
    this.vista = document.getElementById("publicacion") as HTMLElement;
    this.inTitulo = document.getElementById("publicacion_inTitulo") as HTMLInputElement;
    this.inVistas = document.getElementById("publicacion_inVistas") as HTMLInputElement;
    this.selTipo = document.getElementById("publicacion_selTipo") as HTMLSelectElement;
    this.inExtra = document.getElementById("publicacion_inExtra") as HTMLInputElement;
    this.btAceptar = document.getElementById("publicacion_btAceptar") as HTMLButtonElement;
    this.btCancelar = document.getElementById("publicacion_btCancelar") as HTMLButtonElement;
  }

  get titulo(): string {
    return this.inTitulo.value;
  }
  get vistas(): number {
    return +this.inVistas.value;
  }
  get tipo(): string {
    return this.selTipo.value;
  }
  get extra(): number {
    return +this.inExtra.value;
  }

  
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}