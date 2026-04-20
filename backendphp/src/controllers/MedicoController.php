<?php
namespace App\Controllers;

use App\Services\MedicoService;

class MedicoController {
    private MedicoService $service;

    public function __construct() {
        $this->service = new MedicoService();
    }

    public function index(): void {
        $medicos = $this->service->findAll();

        $this->jsonResponse($medicos);
    }

    public function store(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        try {
            $this->service->create($data);

            $this->jsonResponse(null, null, 201);
        } catch (\InvalidArgumentException $e) {
            $this->jsonResponse(null, $e->getMessage(), 400);
        } catch (\Exception $e) {
            $this->jsonResponse(null, 'Erro interno do servidor', 500);
        }
    }

    private function jsonResponse($data, $errors = null, int $statusCode = 200): void {
        header('Content-Type: application/json');
        http_response_code($statusCode);

        echo json_encode([
            'data' => $data,
            'errors' => $errors
        ]);
    }
}
?>