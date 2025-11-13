const usuarios = [
  new Cliente("Luis", "luis@unsa.edu.pe", 3),
  new Administrador("María", "maria@unsa.edu.pe", ["crear", "editar"]),
  new Cliente("Pedro", "pedro@unsa.edu.pe", 5)
];

usuarios.forEach(usuario => {
  console.log(usuario.mostrarInfo());
});