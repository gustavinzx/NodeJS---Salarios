const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const salarios = [];

function perguntarSalario() {
  rl.question('Digite um salário (ou "fim" para encerrar): R$ ', (entrada) => {
    if (entrada.toLowerCase() === 'fim') {
      if (salarios.length === 0) {
        console.log('\nNenhum salário informado. Encerrando...');
        rl.close();
        return;
      }
      exibirResultado();
    } else {
      const valor = parseFloat(entrada.replace(',', '.'));
      if (isNaN(valor) || valor < 0) {
        console.log('Valor inválido. Digite um número positivo.');
      } else {
        salarios.push(valor);
        console.log(`✔ Salário R$ ${valor.toFixed(2)} adicionado.\n`);
      }
      perguntarSalario();
    }
  });
}

function exibirResultado() {
  const maiorSalario = Math.max(...salarios);

  console.log('\n========================================');
  console.log('            RESULTADO FINAL             ');
  console.log('========================================');
  console.log('\n📋 Lista de salários informados:');
  salarios.forEach((s, i) => {
    console.log(`   ${i + 1}. R$ ${s.toFixed(2)}`);
  });
  console.log(`\n🏆 Maior salário: R$ ${maiorSalario.toFixed(2)}`);
  console.log('========================================\n');

  // Monta o conteúdo do arquivo .txt
  const linhas = [
    'RELATÓRIO DE SALÁRIOS',
    '========================================',
    '',
    'Lista de salários informados:',
    ...salarios.map((s, i) => `  ${i + 1}. R$ ${s.toFixed(2)}`),
    '',
    `Maior salário: R$ ${maiorSalario.toFixed(2)}`,
    '',
    '========================================',
    `Gerado em: ${new Date().toLocaleString('pt-BR')}`,
  ];

  const conteudo = linhas.join('\n');
  const nomeArquivo = 'resultado_salarios.txt';

  fs.writeFileSync(nomeArquivo, conteudo, 'utf8');
  console.log(`✅ Arquivo "${nomeArquivo}" gerado com sucesso!`);
  console.log('📧 Envie o arquivo para: professorjoaoevangelista@gmail.com\n');

  rl.close();
}

console.log('========================================');
console.log('       PROGRAMA DE ANÁLISE SALARIAL     ');
console.log('========================================');
console.log('Digite os salários um por um.');
console.log('Quando terminar, digite "fim".\n');

perguntarSalario();
