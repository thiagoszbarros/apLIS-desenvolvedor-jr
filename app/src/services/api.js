import axios from 'axios';

// Instância para o Backend PHP (Médicos)
export const apiPHP = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Instância para o Backend Node.js (Pacientes)
export const apiNode = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});
