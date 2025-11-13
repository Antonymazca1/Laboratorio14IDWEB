function normalizarCalificaciones(calificaciones) {
  const maximo = Math.max(...calificaciones);
  return calificaciones.map(nota => nota / maximo);
}

const notas = [10, 14, 18, 20];
const notasNormalizadas = normalizarCalificaciones(notas);
console.log("Original:", notas);
console.log("Normalizadas:", notasNormalizadas);