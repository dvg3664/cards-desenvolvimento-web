const palavra = prompt("Digite uma palavra:").toLowerCase();
const vogaisEncontradas = palavra.match(/[aeiouáéíóúàèìòùãõâêîôûü]/g) || [];

console.log(`Palavra: "${palavra}"`);
console.log(`Vogais encontradas: ${vogaisEncontradas.length > 0 ? vogaisEncontradas.join(", ") : "nenhuma"}`);
console.log(`Total de vogais: ${vogaisEncontradas.length}`);
