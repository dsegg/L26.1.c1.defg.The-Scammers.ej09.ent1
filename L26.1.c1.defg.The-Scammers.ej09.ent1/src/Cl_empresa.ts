import Cl_trabajador from "./Cl_trabajador.js";

export default class Cl_empresa{
    private acSalarios: number;

    constructor(){
        this.acSalarios = 0;
    }

    procesarTrabajador(t: Cl_trabajador): void{
        this.acSalarios += t.salarios();
    }

    totalNomina(): number{
        return this.acSalarios;
    }
}