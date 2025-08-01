import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from '../pages/Home';
import Tarefas from '../pages/Tarefas';
import Perfil from '../pages/Perfil';

const AppRoutes = () => {
  return (
    <Router>
      <nav>
        <ul className='links'>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/tarefas">Tarefas</NavLink></li>
          <li><NavLink to="/perfil">Perfil</NavLink></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tarefas" element={<Tarefas />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
