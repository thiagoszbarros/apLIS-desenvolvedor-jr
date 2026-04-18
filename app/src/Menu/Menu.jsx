import React from "react";
import './Menu.css';
import { useNavigate } from 'react-router-dom';

//Menu com os acessos para cada função

export default function Menu() {
  const alerta = () => {
    alert('Esta função nao foi implementada')
  };
  //Delay entre uma tela e outra
  const navigate = useNavigate();
  const delay = (rota) => {
    setTimeout(() => {
      navigate(rota);
    }, 500);
  }
  return (
    <div id='divMenu'>
      <button className="btM" onClick={() => delay('./Criacao_pacientes/CriacaoPacientes.jsx')}>Gerenciamento de Pacinetes</button>
      <button className="btM" onClick={alerta} >Gerenciamento de Medicos</button>

    </div>
  )
}
