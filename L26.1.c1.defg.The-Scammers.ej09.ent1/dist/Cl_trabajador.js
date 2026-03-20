export default class Cl_trabajador {
    constructor(nombre, cantHorasReg, cantHorasExtras) {
        this._nombre = "";
        this._cantHorasReg = 0;
        this._cantHorasExtras = 0;
        this.nombre = nombre;
        this.cantHorasReg = cantHorasReg;
        this.cantHorasExtras = cantHorasExtras;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set cantHorasReg(cantHorasReg) {
        this._cantHorasReg = +cantHorasReg;
    }
    get cantHorasReg() {
        return this._cantHorasReg;
    }
    set cantHorasExtras(cantHorasExtras) {
        this._cantHorasExtras = +cantHorasExtras;
    }
    get cantHorasExtras() {
        return this._cantHorasExtras;
    }
    costReg() {
        return this.cantHorasReg * 10;
    }
    costExtras() {
        return this.cantHorasExtras * 25;
    }
    salarios() {
        return this.costReg() + this.costExtras();
    }
}
