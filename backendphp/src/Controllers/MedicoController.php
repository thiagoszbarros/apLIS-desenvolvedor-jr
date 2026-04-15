<?php

namespace App\Controllers;

use App\Repositories\MedicoRepository;

class MedicoController {
    private $db;
    private $requestMethod;
    private $repository;
    private $userId;

    public function __construct($db, $requestMethod, $userId = null) {
        $this->db = $db;
        $this->requestMethod = $requestMethod;
        $this->repository = new MedicoRepository($db);
        $this->userId = $userId;
    }

    public function processRequest() {
        switch ($this->requestMethod) {
            case 'GET':
                $response = $this->getAllMedicos();
                break;
            case 'POST':
                $response = $this->createMedicoFromRequest();
                break;
            case 'PUT':
                $response = $this->updateMedicoFromRequest();
                break;
            case 'DELETE':
                $response = $this->deleteMedico();
                break;
            default:
                $response = $this->notFoundResponse();
                break;
        }

        header($response['status_code_header']);
        if ($response['body']) {
            echo json_encode($response['body']);
        }
    }

    private function getAllMedicos() {
        // Obter parâmetros de paginação da URL ou usar padrões
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;

        if ($page < 1) $page = 1;
        if ($limit < 1) $limit = 10;

        $result = $this->repository->findAll($page, $limit);

        return [
            'status_code_header' => 'HTTP/1.1 200 OK',
            'body' => $result
        ];
    }

    private function createMedicoFromRequest() {
        $input = (array) json_decode(file_get_contents('php://input'), TRUE);
        
        if (! $this->validateMedico($input)) {
            return $this->unprocessableEntityResponse();
        }

        $id = $this->repository->create($input);

        if ($id) {
            return [
                'status_code_header' => 'HTTP/1.1 201 Created',
                'body' => [
                    'message' => 'Médico criado com sucesso',
                    'id' => (int)$id
                ]
            ];
        }

        return [
            'status_code_header' => 'HTTP/1.1 500 Internal Server Error',
            'body' => ['message' => 'Erro ao criar médico']
        ];
    }

    private function updateMedicoFromRequest() {
        if (!$this->userId) {
            return $this->unprocessableEntityResponse();
        }

        $input = (array) json_decode(file_get_contents('php://input'), TRUE);
        
        if (! $this->validateMedico($input)) {
            return $this->unprocessableEntityResponse();
        }

        if ($this->repository->update($this->userId, $input)) {
            return [
                'status_code_header' => 'HTTP/1.1 200 OK',
                'body' => ['message' => 'Médico atualizado com sucesso']
            ];
        }

        return [
            'status_code_header' => 'HTTP/1.1 500 Internal Server Error',
            'body' => ['message' => 'Erro ao atualizar médico']
        ];
    }

    private function deleteMedico() {
        if (!$this->userId) {
            return $this->unprocessableEntityResponse();
        }

        if ($this->repository->delete($this->userId)) {
            return [
                'status_code_header' => 'HTTP/1.1 200 OK',
                'body' => ['message' => 'Médico excluído com sucesso']
            ];
        }

        return [
            'status_code_header' => 'HTTP/1.1 500 Internal Server Error',
            'body' => ['message' => 'Erro ao excluir médico']
        ];
    }

    private function validateMedico($input) {
        if (! isset($input['nome']) || ! isset($input['CRM']) || ! isset($input['UFCRM'])) {
            return false;
        }
        return true;
    }

    private function unprocessableEntityResponse() {
        return [
            'status_code_header' => 'HTTP/1.1 422 Unprocessable Entity',
            'body' => [
                'error' => 'Input inválido. Campos nome, CRM e UFCRM são obrigatórios.'
            ]
        ];
    }

    private function notFoundResponse() {
        return [
            'status_code_header' => 'HTTP/1.1 404 Not Found',
            'body' => null
        ];
    }
}
