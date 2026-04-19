<?php

function medicoRoutes($method, $uri, $controller) {

    if ($method === 'GET' && $uri === '/api/v1/medicos') {
        $controller->listar();
    }

    if ($method === 'POST' && $uri === '/api/v1/medicos') {
        $controller->criar();
    }

    if ($method === 'PUT' && preg_match('#/api/v1/medicos/(\d+)#', $uri, $matches)) {
        $controller->atualizar($matches[1]);
    }

    if ($method === 'DELETE' && preg_match('#/api/v1/medicos/(\d+)#', $uri, $matches)) {
        $controller->deletar($matches[1]);
    }
}

?>