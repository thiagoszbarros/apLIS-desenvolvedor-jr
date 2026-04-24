export default function Sidebar({ setPage }) {
    return (
        <div className="w-56 bg-gray-900 text-white min-h-screen p-6">
            <h1 className="text-lg font-bold mb-6">Sistema</h1>

            <button
                onClick={() => setPage('medicos')}
                className="block w-full text-left mb-2 p-2 rounded hover:bg-gray-700"
            >
                Médicos
            </button>

            <button
                onClick={() => setPage('pacientes')}
                className="block w-full text-left p-2 rounded hover:bg-gray-700"
            >
                Pacientes
            </button>
        </div>
    );
}