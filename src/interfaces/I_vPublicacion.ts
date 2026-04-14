export interface I_vPublicacion {
  get titulo(): string;
  get vistas(): number;
  get tipo(): string;
  get extra(): number;
  
  onAceptar(callback: () => void): void; // Cambiamos el nombre a Aceptar
  onCancelar(callback: () => void): void; // Agregamos el Cancelar
  
  mostrar(): void; // Obligamos a que se pueda mostrar
  ocultar(): void; // Obligamos a que se pueda ocultar
}