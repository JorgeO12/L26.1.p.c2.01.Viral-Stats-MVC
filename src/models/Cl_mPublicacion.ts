export default class Cl_mPublicacion {
    private _titulo: string;
    private _vistas: number;
    private _tipo: string;

    // 1. Abrimos el sobre con {} y definimos los tipos con {}
    constructor({ titulo, vistas, tipo = "Desconocido" }: { titulo: string; vistas: number; tipo?: string }) {
        this._titulo = titulo;
        this._vistas = vistas;
        this._tipo = tipo;
    }

    set titulo(titulo: string) {
        this._titulo = titulo;
    }

    set vistas(vistas: number) {
        this._vistas = vistas;
    }

    set tipo(tipo: string) {
        this._tipo = tipo;
    }

    get titulo(): string {
        return this._titulo;
    }

    get vistas(): number {
        return this._vistas;
    }
    get tipo(): string {
        return this._tipo;
    }

    calcPuntosImpacto(): number {
        return 0;
    }
}