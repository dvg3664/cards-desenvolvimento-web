// Card 12 (variação) - Sequência de Fibonacci usando recursão

function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const limite = parseInt(prompt("Digite um número para ver a sequência de Fibonacci até ele:"));

if (isNaN(limite) || limite < 0) {
  console.log("Valor inválido. Digite um número positivo.");
} else {
  const sequencia = [];
  let i = 0;

  while (true) {
    const valor = fibonacci(i);
    if (valor > limite) break;
    sequencia.push(valor);
    i++;
  }

  console.log(`Fibonacci até ${limite}:`);
  console.log(sequencia.join(", "));
  console.log(`Total de termos: ${sequencia.length}`);
}
