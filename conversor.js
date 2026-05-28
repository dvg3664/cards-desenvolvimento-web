const cotacoes = {
  Dólar:  5.70,
  Euro:   6.15,
  Libra:  7.20,
};

function converter(valorReais, taxa) {
  return (valorReais / taxa).toFixed(2);
}

const valor = parseFloat(prompt("Digite o valor em reais (R$):"));

if (isNaN(valor) || valor < 0) {
  console.log("Valor inválido.");
} else {
  console.log(`\nConversão de R$ ${valor.toFixed(2)}:`);
  for (const [moeda, taxa] of Object.entries(cotacoes)) {
    console.log(`  ${moeda}: ${converter(valor, taxa)} (cotação: R$ ${taxa})`);
  }
}
