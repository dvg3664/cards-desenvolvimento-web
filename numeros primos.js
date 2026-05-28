function ehPrimo(num) {
  if (num < 2) return false;
  return Array.from({ length: Math.floor(Math.sqrt(num)) - 1 }, (_, i) => i + 2)
    .every(divisor => num % divisor !== 0);
}

const primos = Array.from({ length: 100 }, (_, i) => i + 1).filter(ehPrimo);

console.log("Números primos entre 1 e 100:");
console.log(primos.join(", "));
console.log(`Total encontrado: ${primos.length} primos`);
