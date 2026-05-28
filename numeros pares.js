const numeros = Array.from({ length: 50 }, (_, i) => i + 1);
const pares = numeros.filter(n => n % 2 === 0);

console.log("Números pares entre 1 e 50:");
console.log(pares.join(", "));
console.log(`Total: ${pares.length} números pares`);
