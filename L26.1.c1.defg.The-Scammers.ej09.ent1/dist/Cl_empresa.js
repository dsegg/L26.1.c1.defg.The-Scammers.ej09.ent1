export default class Cl_empresa {
    constructor() {
        this.acSalarios = 0;
    }
    procesarTrabajador(t) {
        this.acSalarios += t.salarios();
    }
    totalNomina() {
        return this.acSalarios;
    }
}
