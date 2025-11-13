function calcularDistancias(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distanciaEntrePuntos = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));

  const distanciaPunto1Origen = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));
  const distanciaPunto2Origen = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));

  const sumaDistanciasOrigen = distanciaPunto1Origen + distanciaPunto2Origen;

  console.log("Distancia entre puntos:", distanciaEntrePuntos);
  console.log("Distancia del punto 1 al origen:", distanciaPunto1Origen);
  console.log("Distancia del punto 2 al origen:", distanciaPunto2Origen);
  console.log("Suma de distancias al origen:", sumaDistanciasOrigen);
}

const x1 = Number(prompt("x1:"));
const y1 = Number(prompt("y1:"));
const x2 = Number(prompt("x2:"));
const y2 = Number(prompt("y2:"));

calcularDistancias(x1, y1, x2, y2);