<?php

declare(strict_types=1);

class MedicoController
{
  private MedicoModel $model;

  public function __construct(MedicoModel $model)
  {
    $this->model = $model;
  }

  public function index(): void
  {
    $medicos = $this->model->findAll();
    $this->json($medicos);
  }

  public function show(int $id): void
  {
    $medico = $this->model->findById($id);
    if (!$medico) {
      $this->json(['error' => 'Médico não encontrado'], 404);
      return;
    }
    $this->json($medico);
  }

  public function store(): void
  {
    $body = $this->parseBody();

    if (!$this->validate($body, ['nome', 'CRM', 'UFCRM'])) {
      $this->json(['error' => 'Campos obrigatórios: nome, CRM, UFCRM'], 422);
      return;
    }

    try {
      $id = $this->model->create($body);
      $this->json(['message' => 'Médico criado com sucesso', 'id' => $id], 201);
    } catch (PDOException $e) {
      $this->json(['error' => 'Erro ao criar médico'], 500);
    }
  }

  public function update(int $id): void
  {
    if (!$this->model->findById($id)) {
      $this->json(['error' => 'Médico não encontrado'], 404);
      return;
    }

    $body = $this->parseBody();

    if (!$this->validate($body, ['nome', 'CRM', 'UFCRM'])) {
      $this->json(['error' => 'Campos obrigatórios: nome, CRM, UFCRM'], 422);
      return;
    }

    try {
      $this->model->update($id, $body);
      $this->json(['message' => 'Médico atualizado com sucesso']);
    } catch (PDOException $e) {
      $this->json(['error' => 'Erro ao atualizar médico'], 500);
    }
  }

  public function destroy(int $id): void
  {
    if (!$this->model->findById($id)) {
      $this->json(['error' => 'Médico não encontrado'], 404);
      return;
    }

    try {
      $this->model->delete($id);
      $this->json(['message' => 'Médico removido com sucesso']);
    } catch (PDOException $e) {
      $this->json(['error' => 'Erro ao remover médico'], 500);
    }
  }

  private function parseBody(): array
  {
    $raw = file_get_contents('php://input');
    return json_decode($raw ?: '{}', true) ?? [];
  }

  private function validate(array $data, array $required): bool
  {
    foreach ($required as $field) {
      if (empty($data[$field])) {
        return false;
      }
    }
    return true;
  }

  private function json(mixed $data, int $status = 200): void
  {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
  }
}
