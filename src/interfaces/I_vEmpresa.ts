export interface I_vEmpresa {
  // Para mostrar los resultados finales
  reportar({totalPuntos,tipoGanador,}: {totalPuntos: number;tipoGanador: string;}): void;

  // El botón para ir al formulario de agregar publicación
  onAgregar(callback: () => void): void;

  // Métodos de control de pantalla (estilo SPA del profe)
  mostrar(): void;
  ocultar(): void;
}