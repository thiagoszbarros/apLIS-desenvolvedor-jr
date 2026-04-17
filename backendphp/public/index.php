<?php
declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

use App\Config\Connection;
use App\Controllers\MedicoController;
use App\Repositories\MedicoRepository;
use App\Services\Translator;

set_error_handler(static function (int $severity, string $message, string $file, int $line): bool {
    throw new ErrorException($message, 0, $severity, $file, $line);
});

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept-Language');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    return;
}

$t = new Translator($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? null);

try {
    $method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    $path   = rtrim(parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/', '/') ?: '/';

    if ($method === 'GET' && $path === '/health') {
        respond(200, ['status' => 'ok']);
    }

    $controller = new MedicoController(new MedicoRepository(Connection::getPdo()), $t);
    $m          = [];

    $r = match (true) {
        $method === 'GET'    && $path === '/api/v1/medicos'
            => $controller->index(),
        $method === 'POST'   && $path === '/api/v1/medicos'
            => $controller->store(parse_json_body()),
        $method === 'GET'    && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1
            => $controller->show((int) $m[1]),
        $method === 'PUT'    && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1
            => $controller->update((int) $m[1], parse_json_body()),
        $method === 'DELETE' && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1
            => $controller->destroy((int) $m[1]),
        default
            => ['status' => 404, 'body' => ['error' => ['code' => 'NOT_FOUND', 'message' => $t('route_not_found')]]],
    };

    respond($r['status'], $r['body']);
} catch (JsonException) {
    respond(400, ['error' => ['code' => 'INVALID_JSON', 'message' => $t('invalid_json')]]);
} catch (Throwable $e) {
    error_log(sprintf('[%s] %s in %s:%d', $e::class, $e->getMessage(), $e->getFile(), $e->getLine()));
    respond(500, ['error' => ['code' => 'INTERNAL_ERROR', 'message' => 'Internal server error']]);
}

function respond(int $status, mixed $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function parse_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') {
        return [];
    }
    $decoded = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    return is_array($decoded) ? $decoded : [];
}
