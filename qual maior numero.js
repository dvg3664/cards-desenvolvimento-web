const num1 = parseFloat(prompt("Digite o primeiro número:"));
const num2 = parseFloat(prompt("Digite o segundo número:"));

if (isNaN(num1) || isNaN(num2)) {
  console.log("Valores inválidos.");
} else {
  const maior = Math.max(num1, num2);
  const menor = Math.min(num1, num2);

  if (num1 === num2) {
    console.log("Os dois números são iguais.");
  } else {
    console.log(`Maior: ${maior} | Menor: ${menor}`);
  }
}
