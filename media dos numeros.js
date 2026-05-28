const numeros = [];

for (let i = 1; i <= 5; i++) {
  const valor = parseFloat(prompt(`Digite o ${i}º número:`));
  if (isNaN(valor)) {
    console.log(`Valor inválido no ${i}º número. Encerrando.`);
    process.exit(1);
  }
  numeros.push(valor);
}

const soma = numeros.reduce((acc, n) => acc + n, 0);
const media = soma / numeros.length;

console.log(`Números inseridos: ${numeros.join(", ")}`);
console.log(`Soma: ${soma}`);
console.log(`Média: ${media.toFixed(2)}`);
