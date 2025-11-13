class Empleado {
  constructor(nombre, sueldoBase) {
    this.nombre = nombre;
    this.sueldoBase = sueldoBase;
  }

  calcularSueldo() {
    return this.sueldoBase;
  }
}

class Programador extends Empleado {
  constructor(nombre, sueldoBase, lenguaje) {
    super(nombre, sueldoBase);
    this.lenguaje = lenguaje;
  }

  calcularSueldo() {
    return super.calcularSueldo() * 1.1;
  }
}

class ProgramadorSenior extends Programador {
  constructor(nombre, sueldoBase, lenguaje) {
    super(nombre, sueldoBase, lenguaje);
  }

  calcularSueldo() {
    return super.calcularSueldo() * 1.25;
  }
}

const emp = new Empleado("Juan", 2000);
const prog = new Programador("Sofía", 3000, "JavaScript");
const progSenior = new ProgramadorSenior("Diego", 4000, "Python");

console.log(emp.nombre, "sueldo:", emp.calcularSueldo());
console.log(prog.nombre, "sueldo:", prog.calcularSueldo());
console.log(progSenior.nombre, "sueldo:", progSenior.calcularSueldo());
