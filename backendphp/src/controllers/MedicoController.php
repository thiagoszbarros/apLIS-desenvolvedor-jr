<?php
namespace App\Controllers;

use App\Services\MedicoService;
use App\Http\Response;
use App\Exceptions\NotFoundException;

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
            Response::error('Erro interno', 500);
        }
    }

    public function store(): void {
        $data = json_decode(file_get_contents('php://input'), true);

        if ($data === null) {
            Response::error('JSON inválido', 400);
            return;
        }

        try {
            $this->service->create($data);

            Response::jsonResponse('Médico criado com sucesso', null, 201);
        } catch (\InvalidArgumentException $e) {
            Response::error( $e->getMessage(), 400);
        } catch (\Exception $e) {
            Response::error('Erro interno do servidor', 500);
        }
    }

    public function update(int $id): void {
       $data = json_decode(file_get_contents('php://input'), true);

        if ($data === null) {
            Response::error('JSON inválido', 400);
            return;
        }

        try {
            $this->service->update($id, $data);

            Response::jsonResponse('Médico atualizado com sucesso');
        } catch (\InvalidArgumentException $e) {
            Response::error($e->getMessage(), 400);
        } catch (NotFoundException $e) {
            Response::error($e->getMessage(), 404);
        } catch (\Exception $e) {
            Response::error('Erro interno do servidor', 500);
        }
    }

    public function delete(int $id): void {
        try {
            $this->service->delete($id);

            Response::jsonResponse('Médico removido com sucesso', null, 204);
        } catch (NotFoundException $e) {
            Response::error('Médico não encontrado', 404);
        } catch (\Exception $e) {
            Response::error('Erro interno do servidor', 500);
        }
    }
}
?>