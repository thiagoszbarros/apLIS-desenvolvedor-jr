<?php

namespace App\routes;

use App\controllers\MedicosController;

function medicosRoutes(string $method, string $path, array $body): bool
{
    $controller = new MedicosController();
    $base = '/api/v1/medicos';

    if ($path === $base || $path === $base . '/') {
        if ($method === 'GET') {
            $controller->index();
            return true;
        }
        if ($method === 'POST') {
            $controller->store($body);
            return true;
        }
    }

    $pattern = '#^' . preg_quote($base, '#') . '/(\d+)$#';
    if (preg_match($pattern, $path, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'GET') {
            $controller->show($id);
            return true;
        }
        if ($method === 'PUT') {
            $controller->update($id, $body);
            return true;
        }
        if ($method === 'DELETE') {
            $controller->destroy($id);
            return true;
        }
    }

    return false;
}
