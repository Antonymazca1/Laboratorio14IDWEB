class Producto {
  #nombre;
  #precio;
  #stock;

  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  get nombre() {
    return this.#nombre;
  }

  set nombre(valor) {
    this.#nombre = valor;
  }

  get precio() {
    return this.#precio;
  }

  set precio(valor) {
    const numero = Number(valor);
    if (!Number.isFinite(numero) || numero <= 0) {
      throw new Error("Precio inválido, debe ser mayor a 0");
    }
    this.#precio = numero;
  }

  get stock() {
    return this.#stock;
  }

  set stock(valor) {
    const numero = Number(valor);
    if (!Number.isInteger(numero) || numero <= 0) {
      throw new Error("Stock inválido, debe ser entero mayor a 0");
    }
    this.#stock = numero;
  }

  vender(cantidad) {
    const numero = Number(cantidad);
    if (!Number.isInteger(numero) || numero <= 0) {
      console.log("Cantidad a vender inválida");
      return false;
    }
    if (numero > this.#stock) {
      console.log("No hay stock suficiente");
      return false;
    }
    this.#stock -= numero;
    console.log("Venta realizada. Stock restante:", this.#stock);
    return true;
  }
}

const prod11 = new Producto("Mouse", 50, 10);
console.log(prod11.nombre, prod11.precio, prod11.stock);
prod11.vender(3);
prod11.vender(20);
