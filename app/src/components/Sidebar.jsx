export default function Sidebar({ setPage }) {
    return (
        <div className="w-48 bg-gray-800 text-white min-h-screen p-4">
            <button onClick={() => setPage('medicos')} className="block mb-2">
                Médicos
            </button>
            <button onClick={() => setPage('pacientes')} className="block mb-2">
                Pacientes
            </button>
        </div>
    );
}