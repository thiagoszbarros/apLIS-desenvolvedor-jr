<?php
// Configurações de CORS para aceitar requisições do React
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Se for uma requisição OPTIONS (Preflight do CORS), encerramos aqui com sucesso
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Incluindo arquivos necessários
require_once __DIR__ . '/src/config/Database.php';
require_once __DIR__ . '/src/controllers/MedicoController.php';

// Inicializando o banco e o Controller
$database = new Database();
$db = $database->connect();
$controller = new MedicoController($db);

// Pegando a URL acessada para criarmos nossas rotas
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER["REQUEST_METHOD"];

// ==========================================
// ROTAS DE MÉDICOS
// ==========================================
$base_url = '/api/v1/medicos';

// Verifica se a URL acessada começa com a nossa base de médicos
if (strpos($uri, $base_url) === 0) {
    
    // Tenta extrair o ID da URL (ex: /api/v1/medicos/1)
    $id = null;
    $parts = explode('/', $uri);
    if (isset($parts[4]) && is_numeric($parts[4])) {
        $id = (int) $parts[4];
    }

    if ($method === 'GET') {
        $controller->listar();
        exit();
    }
    
    if ($method === 'POST') {
        $dados = json_decode(file_get_contents("php://input"));
        $controller->cadastrar($dados);
        exit();
    }

    if ($method === 'PUT' && $id) {
        $dados = json_decode(file_get_contents("php://input"));
        $controller->atualizar($id, $dados);
        exit();
    }

    if ($method === 'DELETE' && $id) {
        $controller->deletar($id);
        exit();
    }
}
// Em breve, vamos colocar as rotas /api/v1/medicos aqui embaixo!
echo json_encode(["erro" => "Rota não encontrada"]);
http_response_code(404);