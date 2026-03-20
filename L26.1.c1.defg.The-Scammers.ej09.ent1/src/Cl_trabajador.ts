export default class Cl_trabajador{
   
    private _nombre: string=""
    private _cantHorasReg: number=0
    private _cantHorasExtras: number=0

    constructor(nombre: string, cantHorasReg: number, cantHorasExtras: number){
        this.nombre = nombre;
        this.cantHorasReg = cantHorasReg
        this.cantHorasExtras = cantHorasExtras
    }

    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string{
        return this._nombre
    }
    set cantHorasReg(cantHorasReg: number){
        this._cantHorasReg = +cantHorasReg;
    }
    get cantHorasReg(): number{
        return this._cantHorasReg
    }

    set cantHorasExtras(cantHorasExtras: number){
        this._cantHorasExtras = +cantHorasExtras
    }
    get cantHorasExtras(): number{
        return this._cantHorasExtras
    }

    costReg(): number{
        return this.cantHorasReg*10
    }
    costExtras(): number{
        return this.cantHorasExtras*25
    }
    salarios(): number{
        return this.costReg()+this.costExtras();
    }
}
