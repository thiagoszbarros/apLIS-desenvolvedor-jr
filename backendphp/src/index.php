<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

// Autoloader simples para namespaces
spl_autoload_register(function ($class) {
    $prefix = 'App\\';
    $base_dir = __DIR__ . '/';
    $len = strlen($prefix);
    if (strncmp($prefix, $class, $len) !== 0) {
        return;
    }
    $relative_class = substr($class, $len);
    $file = $base_dir . str_replace('\\', '/', $relative_class) . '.php';
    if (file_exists($file)) {
        require $file;
    }
});

use App\Config\Database;
use App\Controllers\MedicoController;

$database = new Database();
$db = $database->getConnection();

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', $uri);

// Rota base esperada: /api/v1/medicos
if ($uri[1] !== 'api' || $uri[2] !== 'v1' || $uri[3] !== 'medicos') {
    header("HTTP/1.1 404 Not Found");
    exit();
}

$userId = null;
if (isset($uri[4])) {
    $userId = (int) $uri[4];
}

$requestMethod = $_SERVER["REQUEST_METHOD"];
$acceptLanguage = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? 'pt';

$translator = new \App\Services\TranslationService($acceptLanguage);

$controller = new MedicoController($db, $requestMethod, $userId, $translator);
$controller->processRequest();
