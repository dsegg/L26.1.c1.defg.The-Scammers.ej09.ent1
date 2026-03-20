import Cl_trabajador from "./Cl_trabajador.js";
import Cl_empresa from "./Cl_empresa.js";

const trabajador1: Cl_trabajador = new Cl_trabajador("Mary", 30, 10);
const trabajador2: Cl_trabajador = new Cl_trabajador("José", 35, 5);
const trabajador3: Cl_trabajador = new Cl_trabajador("Carlos", 35, 0);
const trabajador4: Cl_trabajador = new Cl_trabajador("Pedro", 25, 10);

let empresa = new Cl_empresa();
empresa.procesarTrabajador(trabajador1);
empresa.procesarTrabajador(trabajador2);
empresa.procesarTrabajador(trabajador3);
empresa.procesarTrabajador(trabajador4);

let body = document.getElementById("body");
if (body){
    body.innerHTML = `El salario del trabajador ${trabajador1.nombre} es de: $${trabajador1.salarios()}`
    body.innerHTML += `<br> El salario del trabajador ${trabajador2.nombre} es de: $${trabajador2.salarios()}`
    body.innerHTML += `<br> El salario del trabajador ${trabajador3.nombre} es de: $${trabajador3.salarios()}`
    body.innerHTML += `<br> El salario del trabajador ${trabajador4.nombre} es de: $${trabajador4.salarios()}`
    body.innerHTML += `<br>--------------------------------------------------------------------------------------`
    body.innerHTML += `<br> El total de la nómina pagada es de: $${empresa.totalNomina()}`
}