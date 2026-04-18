import { useState } from 'react';
import Menu from './Menu/Menu.jsx';
import CriacaoPacientes from './Criacao_pacientes/CriacaoPacientes.jsx';
import {BrowserRouter ,Routes, Route} from 'react-router-dom';

function App() {
  return (
  <BrowserRouter>
    <Routes>
      {/*Menu*/}
      <Route path ="/"element={<Menu />}/>
       {/*Gerenciamento de Pacientes*/}
      <Route path ="/Criacao_pacientes/CriacaoPacientes.jsx" element={<CriacaoPacientes />}/>
    </Routes>
  </BrowserRouter>
  )
}

export default App
