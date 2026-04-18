<?php

namespace App\controllers;

use App\services\MedicosService;

class MedicosController
{
    private MedicosService $service;

    public function __construct()
    {
        $this->service = new MedicosService();
    }

    public function index(): void
    {
        $medicos = $this->service->findAll();
        http_response_code(200);
        echo json_encode($medicos);
    }

    public function store(array $body): void
    {
        $medico = $this->service->create($body);
        http_response_code(201);
        echo json_encode($medico);
    }

    public function show(int $id): void
    {
        $medico = $this->service->findById($id);
        http_response_code(200);
        echo json_encode($medico);
    }

    public function update(int $id, array $body): void
    {
        $medico = $this->service->update($id, $body);
        http_response_code(200);
        echo json_encode($medico);
    }

    public function destroy(int $id): void
    {
        $this->service->delete($id);
        http_response_code(204);
    }
}
