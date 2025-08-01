import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Perfil = () => {
  const { usuario, setUsuario } = useContext(UserContext);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !idade) {
      alert("Preencha todos os campos");
      return;
    }

    setUsuario({ nome, idade: parseInt(idade) });
    setNome('');
    setIdade('');
  };

  return (
    <div className='perfil'>
      <h1 className='title-perfil'>Perfil do Usuário</h1>

      <form onSubmit={handleSubmit}>
        
        <input className='input-perfil' type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder='Digite o nome' /><br />

        
        <input className='input-perfil' type="number" value={idade} onChange={(e) => setIdade(e.target.value)} placeholder='Digite a idade' /><br /><br />

        <button className='btn-perfil' type="submit">Salvar Perfil</button>
      </form>

      {usuario && (
        <div style={{ marginTop: '20px' }}>
          <h2>Dados Cadastrados:</h2>
          <p>Nome: {usuario.nome}</p>
          <p>Idade: {usuario.idade}</p>
        </div>
      )}
    </div>
  );
};

export default Perfil;
