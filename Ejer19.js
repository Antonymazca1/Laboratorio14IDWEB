class Notificacion {
  enviar() {
    throw new Error("Método enviar");
  }
}

class Email extends Notificacion {
  constructor(destinatario, asunto) {
    super();
    this.destinatario = destinatario;
    this.asunto = asunto;
  }

  enviar() {
    console.log(
      "Enviando EMAIL a " + this.destinatario + " con asunto: " + this.asunto
    );
  }
}

class SMS extends Notificacion {
  constructor(numero, mensaje) {
    super();
    this.numero = numero;
    this.mensaje = mensaje;
  }

  enviar() {
    console.log("Enviando SMS a " + this.numero + ": " + this.mensaje);
  }
}

class Push extends Notificacion {
  constructor(dispositivoId, mensaje) {
    super();
    this.dispositivoId = dispositivoId;
    this.mensaje = mensaje;
  }

  enviar() {
    console.log(
      "Enviando PUSH al dispositivo " + this.dispositivoId + ": " + this.mensaje
    );
  }
}

function procesarNotificaciones(lista) {
  lista.forEach(notificacion => {
    notificacion.enviar();
  });
}

const notif1 = new Email("usuario@unsa.edu.pe", "Bienvenido");
const notif2 = new SMS("+51999999999", "Tu código es 1234");
const notif3 = new Push("device-abc-123", "Tienes una nueva alerta");

procesarNotificaciones([notif1, notif2, notif3]);
