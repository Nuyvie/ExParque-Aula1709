const dados = require("./rules.json");


const restricoes = dados.Parque.find((o) => o.Restricoes).Restricoes[0];
const listaBrinquedos = dados.Parque.find((o) => o.Brinquedos).Brinquedos;

function brinquedoExiste(nomeBrinquedo) {
  return listaBrinquedos.some(
    (b) => b.toLowerCase() === String(nomeBrinquedo).toLowerCase()
  );
}


function avaliarRegra(textoRegra, x) {
  const m = textoRegra.match(/^\s*X\s*(>=|<=|==|>|<)\s*(\d+(?:\.\d+)?)\s*$/);
  if (!m) throw new Error(`Regra inválida: ${textoRegra}`);
  const valor = parseFloat(m[2]);
  switch (m[1]) {
    case ">":  return x > valor;
    case ">=": return x >= valor;
    case "<":  return x < valor;
    case "<=": return x <= valor;
    case "==": return x === valor;
  }
}


function verificarAcesso(dadosPessoaJSON, nomeBrinquedo) {
  const pessoa = JSON.parse(dadosPessoaJSON);

  const brinquedo = restricoes.Brinquedos.find(
    (b) => b.nome.toLowerCase() === String(nomeBrinquedo).toLowerCase()
  );
  if (!brinquedo) {
    return { permitido: false, motivo: "Brinquedo inválido." };
  }


  const campos = { Idade: pessoa.idade, Altura: pessoa.altura };

  for (const nomeRegra of brinquedo.regras) {
    const regra = restricoes.Regras.find((r) => r.nome === nomeRegra);
    if (!avaliarRegra(regra.regra, campos[nomeRegra])) {
      return {
        permitido: false,
        motivo: `Não atende à regra de ${nomeRegra} (${regra.regra}).`,
      };
    }
  }
  return { permitido: true, motivo: "Requisitos atendidos." };
}

module.exports = { verificarAcesso, brinquedoExiste };
