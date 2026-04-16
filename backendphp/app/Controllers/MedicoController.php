<?php
class MedicoController {
    private $model;
    public function __construct() { $this->model = new MedicoModel(); }

    public function index() { http_response_code(200); echo json_encode($this->model->findAll()); }

    public function store() {
        $data = json_decode(file_get_contents('php://input'), true);
        $errors = $this->validate($data);
        if (!empty($errors)) {
            http_response_code(422);
            echo json_encode(['errors' => $errors]);
            return;
        }
        try {
            $dbData = ['nome' => $data['nome'] ?? '', 'crm' => $data['CRM'] ?? '', 'ufcrm' => $data['UFCRM'] ?? ''];
            $this->model->create($dbData);
            echo json_encode(['message' => I18n::get('medico_created')]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['errors' => ['server' => 'Erro interno ao criar médico']]);
        }
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true);
        $errors = $this->validate($data);
        if (!empty($errors)) {
            http_response_code(422);
            echo json_encode(['errors' => $errors]);
            return;
        }
        try {
            $dbData = ['nome' => $data['nome'] ?? '', 'crm' => $data['CRM'] ?? '', 'ufcrm' => $data['UFCRM'] ?? ''];
            $this->model->update((int)$id, $dbData);
            echo json_encode(['message' => I18n::get('medico_updated')]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['errors' => ['server' => 'Erro interno ao atualizar médico']]);
        }
    }

    public function delete($id) {
        $this->model->delete((int)$id);
        echo json_encode(['message' => I18n::get('medico_deleted')]);
    }

    private function validate($data) {
        $errors = [];
        if (!$data) return ['server' => 'Dados inválidos'];

        if (empty($data['nome']) || strlen(trim($data['nome'])) < 3) {
            $errors['nome'] = 'Nome deve ter pelo menos 3 caracteres';
        }

        if (empty($data['CRM']) || !preg_match('/^\d+$/', $data['CRM'])) {
            $errors['CRM'] = 'CRM deve conter apenas números';
        }

        if (empty($data['UFCRM']) || !preg_match('/^[A-Z]{2}$/', $data['UFCRM'])) {
            $errors['UFCRM'] = 'UF deve conter exatamente 2 letras maiúsculas';
        }

        return $errors;
    }
}
