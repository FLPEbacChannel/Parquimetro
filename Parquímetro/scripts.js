class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcular() {
    if (this.valor < 1) {
      return {
        mensagem: "Valor insuficiente",
      };
    }

    let tempo = 0;
    let valorUsado = 0;

    // Regras do estacionamento
    if (this.valor >= 1 && this.valor < 1.75) {
      tempo = 30;
      valorUsado = 1;
    } 
    else if (this.valor >= 1.75 && this.valor < 3) {
      tempo = 60;
      valorUsado = 1.75;
    } 
    else if (this.valor >= 3) {
      tempo = 120;
      valorUsado = 3;
    }

    let troco = this.valor - valorUsado;

    return {
      tempo,
      troco: troco.toFixed(2)
    };
  }
}

// interação com a interface
document.getElementById("calcular").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("valor").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(valor)) {
    resultadoDiv.innerHTML = "Digite um valor válido";
    return;
  }

  const parquimetro = new Parquimetro(valor);
  const resultado = parquimetro.calcular();

  if (resultado.mensagem) {
    resultadoDiv.innerHTML = resultado.mensagem;
  } else {
    resultadoDiv.innerHTML = `
      Tempo: ${resultado.tempo} minutos <br>
      Troco: R$ ${resultado.troco}
    `;
  }
});