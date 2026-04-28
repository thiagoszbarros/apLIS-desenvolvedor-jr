<?php

/**
 * @fileoverview Front Controller e roteador principal do backend PHP — Clínica Saúde (Médicos).
 *
 * Este é o único ponto de entrada HTTP do backend PHP. Todas as requisições
 * são redirecionadas para este arquivo pelo servidor embutido do PHP:
 *   php -S localhost:8000 src/index.php
 *
 * Responsabilidades (em ordem de execução):
 *   1. Carrega as variáveis de ambiente do arquivo .env
 *   2. Define os headers CORS para permitir requisições do frontend React
 *   3. Responde às requisições OPTIONS (preflight CORS)
 *   4. Inicializa o sistema de i18n e o MedicoController
 *   5. Roteia a requisição para o método correto do controller
 *   6. Serializa e envia a resposta JSON com o status HTTP adequado
 *
 * Rotas suportadas:
 *   GET    /api/v1/medicos        → MedicoController::index()
 *   POST   /api/v1/medicos        → MedicoController::store($input)
 *   GET    /api/v1/medicos/{id}   → MedicoController::show($id)
 *   PUT    /api/v1/medicos/{id}   → MedicoController::update($id, $input)
 *   DELETE /api/v1/medicos/{id}   → MedicoController::destroy($id)
 */

// ── 1. Carregamento das variáveis de ambiente (.env) ─────────────────────────
// PHP não tem suporte nativo a .env — leitura manual linha a linha
$envPath = __DIR__ . '/../.env';
if (file_exists($envPath)) {
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Ignora linhas de comentário que começam com #
        if (strpos(trim($line), '#') === 0) continue;
        // Separa a chave do valor no primeiro sinal de =
        list($name, $value) = explode('=', $line, 2);
        putenv(trim($name) . '=' . trim($value));
    }
}

// ── 2. Headers CORS ──────────────────────────────────────────────────────────
// Permite que o frontend React (localhost:5173) acesse esta API
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// Accept-Language é necessário para o sistema de i18n funcionar
header("Access-Control-Allow-Headers: Content-Type, Authorization, Accept-Language");

// ── 3. Preflight CORS (OPTIONS) ───────────────────────────────────────────────
// Browsers enviam uma requisição OPTIONS antes de POST/PUT/DELETE cross-origin.
// Respondemos com 200 imediatamente sem processar a requisição principal.
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ── 4. Configuração de cabeçalhos de resposta ─────────────────────────────────
// Todas as respostas desta API são em formato JSON
header('Content-Type: application/json');

// ── 5. Carregamento dos módulos ───────────────────────────────────────────────
require_once __DIR__ . '/i18n.php';                         // Função t() para traduções
require_once __DIR__ . '/Controllers/MedicoController.php'; // Controller de médicos

use Controllers\MedicoController;

// ── 6. Extração das informações da requisição ─────────────────────────────────
// Remove query string da URL para simplificar o matching das rotas
$requestUri    = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$requestMethod = $_SERVER['REQUEST_METHOD'];

// ── 7. Instanciação do Controller ─────────────────────────────────────────────
$controller = new MedicoController();
$response   = null;

// ── 8. Roteamento por expressão regular ──────────────────────────────────────
// Rota de coleção: /api/v1/medicos
if (preg_match('/^\/api\/v1\/medicos(?:\/)?$/', $requestUri)) {

    if ($requestMethod == 'GET') {
        // Lista todos os médicos
        $response = $controller->index();

    } elseif ($requestMethod == 'POST') {
        // Cria um novo médico — lê o corpo JSON da requisição
        $input    = json_decode(file_get_contents('php://input'), true);
        $response = $controller->store($input);
    }

// Rota de recurso individual: /api/v1/medicos/{id}
// O grupo de captura ([0-9]+) extrai o ID numérico da URL
} elseif (preg_match('/^\/api\/v1\/medicos\/([0-9]+)$/', $requestUri, $matches)) {
    $id = $matches[1]; // ID capturado da URL

    if ($requestMethod == 'GET') {
        // Busca um médico específico pelo ID
        $response = $controller->show($id);

    } elseif ($requestMethod == 'PUT') {
        // Atualiza dados de um médico — lê o corpo JSON
        $input    = json_decode(file_get_contents('php://input'), true);
        $response = $controller->update($id, $input);

    } elseif ($requestMethod == 'DELETE') {
        // Remove um médico permanentemente
        $response = $controller->destroy($id);
    }
}

// ── 9. Serialização e envio da resposta ──────────────────────────────────────
if ($response) {
    // Aplica o código de status HTTP retornado pelo controller (200, 201, 400, 404...)
    http_response_code($response['status']);
    echo json_encode($response['data']);
} else {
    // Nenhuma rota correspondeu — retorna 404
    http_response_code(404);
    echo json_encode(['error' => t('route_not_found')]);
}
