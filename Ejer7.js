function gradosARadianes(grados) {
  const radianes = grados * (Math.PI / 180);
  console.log("Grados:", grados);
  console.log("Radianes:", radianes);
  console.log("Seno:", Math.sin(radianes));
  console.log("Coseno:", Math.cos(radianes));
  return radianes;
}

function radianesAGrados(radianes) {
  const grados = radianes * (180 / Math.PI);
  console.log("Radianes:", radianes);
  console.log("Grados:", grados);
  return grados;
}

const gradosInput = Number(prompt("Ingresa un angulo en grados:"));
gradosARadianes(gradosInput);

const radianesInput = Number(prompt("Ingresa un angulo en radianes:"));
radianesAGrados(radianesInput);