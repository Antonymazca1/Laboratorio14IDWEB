function lanzarDados() {
  const dado1 = numeroAleatorio(1, 6);
  const dado2 = numeroAleatorio(1, 6);
  const suma = dado1 + dado2;

  console.log("Dado 1:", dado1);
  console.log("Dado 2:", dado2);
  console.log("Suma:", suma);
}

lanzarDados();