<?php
namespace App\Controllers;

use App\Services\MedicoService;
use App\Http\Response;

class MedicoController {
    private MedicoService $service;

    public function __construct() {
        $this->service = new MedicoService();
    }

    public function index(): void {
        try {
            $medicos = $this->service->findAll();
            Response::jsonResponse($medicos);
        } catch (\Exception $e) {
            Response::jsonResponse(null, ['Erro interno'], 500);
        }
    }

    public function store(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        try {
            $this->service->create($data);

            Response::jsonResponse('Médico criado com sucesso', null, 201);
        } catch (\InvalidArgumentException $e) {
            Response::jsonResponse(null, $e->getMessage(), 400);
        } catch (\Exception $e) {
            Response::jsonResponse(null, 'Erro interno do servidor', 500);
        }
    }
}
?>