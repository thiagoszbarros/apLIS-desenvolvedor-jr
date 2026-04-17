<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/Config/Database.php';
require_once __DIR__ . '/Models/Medico.php';
require_once __DIR__ . '/Controllers/MedicoController.php';

use App\Config\Database;
use App\Controllers\MedicoController;

$database = new Database();
$db = $database->getConnection();
$controller = new MedicoController($db);

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

if ($uri === '/api/v1/medicos') {
    $data = null;
    if ($method === 'POST' || $method === 'PUT') {
        $data = json_decode(file_get_contents("php://input"));
    }
    
    switch ($method) {
        case 'GET':
            $controller->listar();
            break;
        case 'POST':
            $controller->criar($data);
            break;
        case 'PUT':
            $controller->atualizar($data);
            break;
        case 'DELETE':
            $id = isset($_GET['id']) ? $_GET['id'] : null;
            $controller->deletar($id);
            break;
        default:
            http_response_code(405);
            echo json_encode(["message" => "Método não permitido"]);
            break;
    }
} else {
    http_response_code(404);
    echo json_encode(["message" => "Rota não encontrada"]);
}