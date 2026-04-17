<?php

namespace App\services;

use App\errors\AppError;
use App\models\MedicosModel;

class MedicosService
{
    private MedicosModel $model;

    public function __construct()
    {
        $this->model = new MedicosModel();
    }

    public function findAll(): array
    {
        return $this->model->findAll();
    }

    public function findById(int $id): array
    {
        $medico = $this->model->findById($id);
        if (!$medico) {
            throw new AppError('medico_nao_encontrado', 404);
        }
        return $medico;
    }

    public function create(array $data): array
    {
        $this->validateFields($data);
        return $this->model->create($data);
    }

    public function update(int $id, array $data): array
    {
        $this->findById($id);
        $this->validateFields($data);
        return $this->model->update($id, $data);
    }

    public function delete(int $id): void
    {
        $this->findById($id);
        $this->model->delete($id);
    }

    private function validateFields(array $data): void
    {
        if (empty($data['nome']) || empty($data['CRM']) || empty($data['UFCRM'])) {
            throw new AppError('campos_obrigatorios', 400);
        }
    }
}
