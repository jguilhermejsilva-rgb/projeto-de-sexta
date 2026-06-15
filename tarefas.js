const tarefas = [];
let proximoId = 1;

function adicionarTarefa(titulo, prioridade = 'media') {
  const tarefa = {
    id: proximoId++,
    titulo,
    prioridade,
    concluida: false,
    criadaEm: new Date().toISOString()
  };

  tarefas.push(tarefa);
  return tarefa;
}

function concluirTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);

  if (tarefa) {
    tarefa.concluida = true;
    return tarefa;
  }

  return null;
}

function listarTarefas(concluida = null) {
  if (concluida === null) {
    return tarefas;
  }

  return tarefas.filter(t => t.concluida === concluida);
}

module.exports = {
  adicionarTarefa,
  concluirTarefa,
  listarTarefas
};