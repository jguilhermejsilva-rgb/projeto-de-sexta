function* tarefasPorPrioridade(tarefas, prioridade) {
  for (const tarefa of tarefas) {
    if (tarefa.prioridade === prioridade) {
      yield tarefa;
    }
  }
}

function* gerarIdsTarefas(prefixo = 'TASK') {
  let contador = 1;

  while (true) {
    yield `${prefixo}-${String(contador).padStart(4, '0')}`;
    contador++;
  }
}

function* paginar(lista, porPagina = 3) {
  for (let i = 0; i < lista.length; i += porPagina) {
    yield lista.slice(i, i + porPagina);
  }
}

module.exports = {
  tarefasPorPrioridade,
  gerarIdsTarefas,
  paginar
};