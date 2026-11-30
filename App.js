const {
  CalcularIdade,
  VerificarFaixaEtaria,
  CalcularMetrosParaCentimetros,
} = require("./src/scripts/calculadoras");
const { verificarAcesso, brinquedoExiste } = require("./src/rules/rules");

const args = process.argv.slice(2);
if (args.length < 6) {
  console.log(
    'Uso: node App.js <Nome> <DataNascimento> <AlturaEmMetros> <Brinquedo> <DataVisita> <NomeAcompanhante>\n' +
      'Obs: se não houver acompanhante, passe "" (vazio) ou "-".'
  );
  process.exit(1);
}

const [nome, dataNascimento, altura, brinquedo, dataVisita, acompanhante] = args;


if (!brinquedoExiste(brinquedo)) {
  console.log(`Brinquedo "${brinquedo}" inválido.`);
  process.exit(1);
}


const anoVisita = Number(dataVisita.split("/")[2]);
const idade = CalcularIdade(dataNascimento, anoVisita);
const faixa = VerificarFaixaEtaria(idade);
const alturaCm = CalcularMetrosParaCentimetros(altura);


const semAcompanhante = !acompanhante || acompanhante.trim() === "" || acompanhante.trim() === "-";
if ((faixa === "Criança" || faixa === "Idoso") && semAcompanhante) {
  console.log(`${nome} (${faixa}) precisa de um acompanhante. Entrada impedida.`);
  process.exit(1);
}


const pessoa = JSON.stringify({ nome, idade, altura: alturaCm, faixa });
const resultado = verificarAcesso(pessoa, brinquedo);

if (!resultado.permitido) {
  console.log(`${nome} não pode entrar em "${brinquedo}": ${resultado.motivo}`);
  process.exit(1);
}

console.log(`${nome} (${idade} anos, ${faixa}, ${alturaCm} cm) pode entrar em "${brinquedo}"! Boa diversão!`);
