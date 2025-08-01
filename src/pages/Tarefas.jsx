import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Tarefas = () => {
  const { usuario } = useContext(UserContext);
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');

  const adicionarTarefa = () => {
    if (novaTarefa.trim()) {
      setTarefas([...tarefas, { id: Date.now(), text: novaTarefa, completed: false }]);
      setNovaTarefa('');
    }
  };

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(tarefa =>
      tarefa.id === id ? { ...tarefa, completed: !tarefa.completed } : tarefa
    ));
  };

  const deletarTarefa = (id) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  return (
    <div className='tarefas'>
      <h1>Lista de Tarefas</h1>
      {usuario && <p><strong>Atividades de: {usuario.nome}</strong></p>}

      <input className='input-tarefa'
        type="text"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        placeholder="Adicionar nova tarefa"
      />
      <button className='btn-tarefa' onClick={adicionarTarefa}>Adicionar</button>

      <ul>
        {tarefas.map(tarefa => (
          <li className='li-tarefas' key={tarefa.id} style={{ textDecoration: tarefa.completed ? 'line-through' : 'none' }}>
            {tarefa.text}
            <button className='btn-completar' onClick={() => toggleTarefa(tarefa.id)}>Completar</button>
            <button className='btn-deletar' onClick={() => deletarTarefa(tarefa.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tarefas;
