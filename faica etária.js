const idade = parseInt(prompt("Digite sua idade:"));

if (isNaN(idade) || idade < 0) {
  console.log("Idade inválida.");
} else {
  let faixa;

  switch (true) {
    case idade <= 11:
      faixa = "CRIANÇA";
      break;
    case idade <= 17:
      faixa = "ADOLESCENTE";
      break;
    case idade <= 59:
      faixa = "ADULTO(A)";
      break;
    default:
      faixa = "IDOSO(A)";
  }

  console.log(`Com ${idade} anos, você é ${faixa}.`);
}
