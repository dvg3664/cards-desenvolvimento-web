let numero;

do {
  numero = parseInt(prompt("Digite um número inteiro:"));
} while (isNaN(numero));

const resultado = numero % 2 === 0 ? "PAR" : "ÍMPAR";
console.log(`${numero} é ${resultado}.`);
