import { FaHospital } from 'react-icons/fa';

export function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <FaHospital size={80} className="mx-auto text-blue-600 mb-6" />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">APLIS</h1>
        <p className="text-xl text-gray-600 mb-8">
          Sistema de Gerenciamento de Médicos e Pacientes
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bem-vindo!</h2>
          <p className="text-gray-600 mb-4">
            Use o menu à esquerda para gerenciar:
          </p>
          <ul className="text-left space-y-2 text-gray-600">
            <li className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Médicos - Cadastro e gerenciamento de médicos
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">•</span>
              Pacientes - Cadastro e gerenciamento de pacientes
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
