const palavra = prompt("Digite uma palavra para inverter:");
let invertida = "";

for (let i = palavra.length - 1; i >= 0; i--) {
  invertida += palavra[i];
}

console.log(`Original:  ${palavra}`);
console.log(`Invertida: ${invertida}`);

if (palavra.toLowerCase() === invertida.toLowerCase()) {
  console.log("✓ Essa palavra é um palíndromo!");
}
