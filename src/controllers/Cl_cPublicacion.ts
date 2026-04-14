import { I_vPublicacion } from "../interfaces/I_vPublicacion.js";
import Cl_mPublicacion from "../models/Cl_mPublicacion.js";
import Cl_mVideo from "../models/Cl_mVideo.js";
import Cl_mImagen from "../models/Cl_mImagen.js";

export default class Cl_cPublicacion {
  private vista: I_vPublicacion;
  private callback!: (Publicacion: Cl_mPublicacion | null) => void;
  constructor(vista: I_vPublicacion) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  // Método para que la Curso llame a este controlador
  solicitarPublicacion(callback: (Publicacion: Cl_mPublicacion | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
 private btAceptarOnClick() {
    let publicacion: Cl_mPublicacion;

    // 2. Aquí decidimos qué "hijo" crear según la vista
    if (this.vista.tipo === "Video") {
      publicacion = new Cl_mVideo({
        titulo: this.vista.titulo,
        vistas: this.vista.vistas,
        duracion: this.vista.extra // El dato extra para video
      });
    } else {
      publicacion = new Cl_mImagen({
        titulo: this.vista.titulo,
        vistas: this.vista.vistas,
        compartidas: this.vista.extra // El dato extra para imagen
      });
    }

    // 3. Ahora sí mandamos el objeto "Hijo" al callback
    this.callback(publicacion);
    this.vista.ocultar();
  }
}