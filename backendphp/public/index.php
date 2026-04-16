<?php
declare(strict_types=1);

// Stub da Fase 1 — responde /health para o healthcheck do docker compose.
// A implementação MVC completa (/api/v1/medicos) entra na Fase 2.

header('Content-Type: application/json; charset=utf-8');

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/';

if (rtrim($path, '/') === '/health' || $path === '/health') {
    echo json_encode(['status' => 'ok']);
    return;
}

http_response_code(404);
echo json_encode([
    'error' => [
        'code'    => 'NOT_FOUND',
        'message' => 'Not found',
    ],
], JSON_UNESCAPED_UNICODE);
