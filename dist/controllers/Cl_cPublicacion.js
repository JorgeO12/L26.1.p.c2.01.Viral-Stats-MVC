import Cl_mVideo from "../models/Cl_mVideo.js";
import Cl_mImagen from "../models/Cl_mImagen.js";
export default class Cl_cPublicacion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    // Método para que la Curso llame a este controlador
    solicitarPublicacion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        let publicacion;
        // 2. Aquí decidimos qué "hijo" crear según la vista
        if (this.vista.tipo === "Video") {
            publicacion = new Cl_mVideo({
                titulo: this.vista.titulo,
                vistas: this.vista.vistas,
                duracion: this.vista.extra // El dato extra para video
            });
        }
        else {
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
