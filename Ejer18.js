class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    this.productos.push(producto);
  }

  calcularTotal() {
    let total = 0;
    this.productos.forEach(p => {
      total += p.precioNumero;
    });
    return total;
  }

  mostrarResumen() {
    console.log("Resumen del carrito:");
    this.productos.forEach(p => {
      console.log(
        "- " + p.nombre + " | Precio: " + p.precio + " | Stock actual: " + p.stock
      );
    });
    console.log("Total a pagar: $" + this.calcularTotal().toFixed(2));
  }
}

const carrito = new Carrito();
const prod1 = new Producto("Mouse", 50, 5);
const prod2 = new Producto("Teclado", 80, 3);

carrito.agregarProducto(prod1);
carrito.agregarProducto(prod2);
carrito.mostrarResumen();
