class Cuenta {
  constructor(saldoInicial = 0) {
    this._saldo = saldoInicial;
  }

  get saldo() {
    return this._saldo;
  }

  depositar(monto) {
    if (monto > 0) {
      this._saldo += monto;
      return true;
    }
    return false;
  }

  retirar(monto) {
    if (monto > 0 && this._saldo >= monto) {
      this._saldo -= monto;
      return true;
    }
    return false;
  }

  transferir(monto, otraCuenta) {
    if (this.retirar(monto)) {
      otraCuenta.depositar(monto);
      return true;
    }
    return false;
  }
}

class CuentaAhorro extends Cuenta {
  retirar(monto) {
    if (monto > 0 && this._saldo >= monto) {
      this._saldo -= monto;
      return true;
    }
    return false;
  }
}

class CuentaCorriente extends Cuenta {
  constructor(saldoInicial = 0, limiteSobregiro = 0) {
    super(saldoInicial);
    this.limiteSobregiro = limiteSobregiro;
  }

  retirar(monto) {
    if (monto <= 0) {
      return false;
    }
    const saldoDespues = this._saldo - monto;
    if (saldoDespues >= -this.limiteSobregiro) {
      this._saldo = saldoDespues;
      return true;
    }
    return false;
  }
}

const ahorro = new CuentaAhorro(1000);
const corriente = new CuentaCorriente(500, 300);

console.log("Saldo ahorro inicial:", ahorro.saldo);
console.log("Saldo corriente inicial:", corriente.saldo);

ahorro.transferir(200, corriente);

console.log("Saldo ahorro después:", ahorro.saldo);
console.log("Saldo corriente después:", corriente.saldo);

corriente.retirar(900);
console.log("Saldo corriente tras sobregiro:", corriente.saldo);
