<?php
namespace App\Routes;

use App\Controllers\MedicoController;
use App\Http\Response;

class Routes {

    public static function handleRequest(string $method, string $uri): void {
        $uri = parse_url($uri, PHP_URL_PATH);

        $controller = new MedicoController();

        if ($method === 'GET' && $uri === '/api/v1/medicos') {
            $controller->index();
            return;
        }

        if ($method === 'POST' && $uri === '/api/v1/medicos') {
            $controller->store();
            return;
        }

        Response::jsonResponse(null, ['Route not found'], 404);
    }
}
?>