const precioStr = prompt("Por favor ingresa el precio del producto:");
const precio = Number(precioStr);

const redondeoAbajo = Math.floor(precio);
const redondeoArriba = Math.ceil(precio);
const redondeoNormal = Math.round(precio);

console.log("Precio original:", precio);
console.log("Redondeo hacia abajo:", redondeoAbajo);
console.log("Redondeo hacia arriba:", redondeoArriba);
console.log("Redondeo normal:", redondeoNormal);