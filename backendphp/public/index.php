<?php

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../src/middlewares/errorHandler.php';
require_once __DIR__ . '/../src/routes/medicosRoutes.php';

use App\config\I18n;
use Dotenv\Dotenv;

$dotenv = Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

header('Content-Type: application/json');

$locale = I18n::resolveLocale($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? null);
$method = $_SERVER['REQUEST_METHOD'];
$path = strtok($_SERVER['REQUEST_URI'], '?');
$body = json_decode(file_get_contents('php://input'), true) ?? [];

try {
    $handled = \App\routes\medicosRoutes($method, $path, $body);

    if (!$handled) {
        http_response_code(404);
        echo json_encode(['error' => 'Not found']);
    }
} catch (\Throwable $e) {
    \App\middlewares\errorHandler($e, $locale);
}
