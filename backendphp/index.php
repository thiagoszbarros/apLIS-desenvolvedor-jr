<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'config.php';
require_once 'src/Database.php';
require_once 'src/MedicoController.php';

try {
    // Initialize database
    $db = new Database(DB_HOST, DB_USER, DB_PASS, DB_NAME, DB_PORT);

    // Create tables if they don't exist
    $db->createMedicosTable();

    // Initialize controller
    $medicoController = new MedicoController($db);

    // Parse request
    $method = $_SERVER['REQUEST_METHOD'];
    $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $path = rtrim($path, '/');

    // Extract the route
    $basePath = '/api/v1/medicos';
    $route = str_replace($basePath, '', $path);

    // Route handling
    if (strpos($path, '/api/v1/medicos') !== false) {
        if ($method === 'GET') {
            if ($route === '' || $route === '/') {
                // GET /api/v1/medicos
                $medicos = $medicoController->getAllMedicos();
                echo json_encode($medicos);
            } else {
                // GET /api/v1/medicos/:id
                $id = (int)explode('/', trim($route, '/'))[0];
                $medico = $medicoController->getMedicoById($id);
                if ($medico) {
                    echo json_encode($medico);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Médico não encontrado']);
                }
            }
        } elseif ($method === 'POST') {
            // POST /api/v1/medicos
            $data = json_decode(file_get_contents('php://input'), true);
            $medico = $medicoController->createMedico($data);
            http_response_code(201);
            echo json_encode([
                'message' => 'Médico criado com sucesso',
                'data' => $medico
            ]);
        } elseif ($method === 'PUT') {
            // PUT /api/v1/medicos/:id
            $id = (int)explode('/', trim($route, '/'))[0];
            $data = json_decode(file_get_contents('php://input'), true);
            $medico = $medicoController->updateMedico($id, $data);
            echo json_encode([
                'message' => 'Médico atualizado com sucesso',
                'data' => $medico
            ]);
        } elseif ($method === 'DELETE') {
            // DELETE /api/v1/medicos/:id
            $id = (int)explode('/', trim($route, '/'))[0];
            $result = $medicoController->deleteMedico($id);
            echo json_encode($result);
        } else {
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
        }
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Rota não encontrada']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
