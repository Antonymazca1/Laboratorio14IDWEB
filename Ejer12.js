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
    return "$" + this.#precio.toFixed(2);
  }

  get precioNumero() {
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

const prod12 = new Producto("Teclado", "120.5", 5);
console.log("Precio formateado:", prod12.precio);
console.log("Precio numérico:", prod12.precioNumero);
prod12.precio = 200;
console.log("Nuevo precio formateado:", prod12.precio);
