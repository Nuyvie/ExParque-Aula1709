export function CalcularIdade(dataNascimento, anoAtual) {
  const ano = dataNascimento.split("/")[2];  
  return anoAtual - Number(ano);
}

export function VerificarFaixaEtaria(idade) {
  if (idade < 18) return "Criança";
  if (idade <= 25) return "Jovem Adulto";
  if (idade < 65) return "Adulto";
  return "Idoso";
}

export function CalcularMetrosParaCentimetros(metros) {
  return Math.round(parseFloat(String(metros).replace(",", ".")) * 100);
}

