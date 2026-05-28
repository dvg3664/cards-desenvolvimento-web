function verificarSituacao(nota) {
  if (nota >= 7) return "APROVADO";
  if (nota >= 5) return "RECUPERAÇÃO";
  return "REPROVADO";
}

const nota = parseFloat(prompt("Digite a nota do aluno (0 a 10):"));

if (isNaN(nota) || nota < 0 || nota > 10) {
  console.log("Nota inválida. Digite um valor entre 0 e 10.");
} else {
  const situacao = verificarSituacao(nota);
  console.log(`Nota: ${nota.toFixed(1)} → Situação: ${situacao}`);
}
