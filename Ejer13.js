class Figura {
  area() {
    throw new Error("area");
  }

  perimetro() {
    throw new Error("perimetro");
  }
}

class Cuadrado extends Figura {
  constructor(lado) {
    super();
    this.lado = lado;
  }

  area() {
    return this.lado * this.lado;
  }

  perimetro() {
    return 4 * this.lado;
  }
}

class Triangulo extends Figura {
  constructor(base, altura, lado2, lado3) {
    super();
    this.base = base;
    this.altura = altura;
    this.lado2 = lado2;
    this.lado3 = lado3;
  }

  area() {
    return (this.base * this.altura) / 2;
  }

  perimetro() {
    return this.base + this.lado2 + this.lado3;
  }
}

const cuadrado = new Cuadrado(4);
console.log("Área cuadrado:", cuadrado.area());
console.log("Perímetro cuadrado:", cuadrado.perimetro());

const triangulo = new Triangulo(3, 4, 5, 6);
console.log("Área triángulo:", triangulo.area());
console.log("Perímetro triángulo:", triangulo.perimetro());