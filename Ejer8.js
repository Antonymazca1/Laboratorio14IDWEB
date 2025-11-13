function generarContrasenaNumerica() {
  let contrasena = "";
  for (let i = 0; i < 6; i++) {
    const digito = Math.floor(Math.random() * 10);
    contrasena += digito;
  }
  return contrasena;
}

console.log(generarContrasenaNumerica());
console.log(generarContrasenaNumerica());
console.log(generarContrasenaNumerica());