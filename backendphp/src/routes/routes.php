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

        if($method === 'PUT' && preg_match('#^/api/v1/medicos/(\d+)$#', $uri, $matches)) {
            $controller->update((int)$matches[1]);
            return;
        }

        if($method === 'DELETE' && preg_match('#^/api/v1/medicos/(\d+)$#', $uri, $matches)) {
            $controller->delete((int)$matches[1]);
            return;
        }

        Response::error('Rota não encontrada', 404);
    }
}
?>