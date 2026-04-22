<?php
require __DIR__ . '/../vendor/autoload.php';

use App\Routes\Routes;
use Dotenv\Dotenv;

$dotenv = Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->load();

$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];

Routes::handleRequest($method, $uri);
?>