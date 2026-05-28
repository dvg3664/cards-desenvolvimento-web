const numero = parseInt(prompt("Digite um número para ver sua tabuada:"));

if (isNaN(numero)) {
  console.log("Valor inválido.");
} else {
  console.log(`--- Tabuada do ${numero} ---`);
  let i = 1;
  while (i <= 10) {
    console.log(`${numero} x ${i} = ${numero * i}`);
    i++;
  }
}
