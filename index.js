const {
  adicionarTarefa,
  concluirTarefa,
  listarTarefas
} = require('./modules/tarefas');

const {
  tarefasPorPrioridade,
  gerarIdsTarefas,
  paginar
} = require('./modules/geradores');

// 1. Populando o sistema
adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

// 2. Concluindo uma tarefa
concluirTarefa(1);

// 3. Listar tarefas de alta prioridade
console.log('\n=== TAREFAS DE ALTA PRIORIDADE ===');

for (const tarefa of tarefasPorPrioridade(
  listarTarefas(),
  'alta'
)) {
  console.log(tarefa);
}

// 4. Paginar tarefas
console.log('\n=== PAGINAÇÃO ===');

const paginas = paginar(listarTarefas());

let contador = 1;

for (const pagina of paginas) {
  console.log(`Página ${contador}`);
  console.log(pagina);

  contador++;

  if (contador > 2) break;
}

// 5. Desafio - Gerar IDs
console.log('\n=== IDs GERADOS ===');

const geradorIds = gerarIdsTarefas();

for (let i = 0; i < 5; i++) {
  console.log(geradorIds.next().value);
}