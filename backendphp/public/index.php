<?php
require_once __DIR__.'/../app/helpers/i18n.php';
require_once __DIR__.'/../app/Config/Database.php';
require_once __DIR__.'/../app/Models/MedicoModel.php';
require_once __DIR__.'/../app/Controllers/MedicoController.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept-Language');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

if (preg_match('#^/api/v1/medicos(?:/(\d+))?$#', $uri, $matches)) {
    $id = $matches[1] ?? null;
    require_once __DIR__.'/../app/Controllers/MedicoController.php';
    $ctrl = new MedicoController();

    match(true) {
        $method === 'GET' && !$id => $ctrl->index(),
        $method === 'POST' => $ctrl->store(),
        $method === 'PUT' && $id => $ctrl->update($id),
        $method === 'DELETE' && $id => $ctrl->delete($id),
        default => http_response_code(405)
    };
} else {
    http_response_code(404); echo json_encode(['error' => 'Not Found']);
}
