<?php

declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type');
  http_response_code(204);
  exit;
}

$db         = getDbConnection();
$model      = new MedicoModel($db);
$controller = new MedicoController($model);

$method = $_SERVER['REQUEST_METHOD'];
$uri    = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri    = rtrim($uri, '/');

if ($uri === '/backendphp/public/api/v1/medicos') {
  match ($method) {
    'GET'  => $controller->index(),
    'POST' => $controller->store(),
    default => respond405(),
  };
} elseif (preg_match('#^/backendphp/public/api/v1/medicos/(\d+)$#', $uri, $m)) {
  $id = (int) $m[1];
  match ($method) {
    'GET'    => $controller->show($id),
    'PUT'    => $controller->update($id),
    'DELETE' => $controller->destroy($id),
    default  => respond405(),
  };
} else {
  header('Content-Type: application/json; charset=utf-8');
  http_response_code(404);
  echo json_encode(['error' => 'Rota não encontrada']);
}

function respond405(): void
{
  header('Content-Type: application/json; charset=utf-8');
  http_response_code(405);
  echo json_encode(['error' => 'Método não permitido']);
}
