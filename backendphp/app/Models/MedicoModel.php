<?php

declare(strict_types=1);

class MedicoModel
{
  private PDO $db;

  public function __construct(PDO $db)
  {
    $this->db = $db;
  }

  public function findAll(): array
  {
    $stmt = $this->db->query('SELECT id, nome, CRM, UFCRM FROM medicos ORDER BY id ASC');
    return $stmt->fetchAll();
  }

  public function findById(int $id): array|false
  {
    $stmt = $this->db->prepare('SELECT id, nome, CRM, UFCRM FROM medicos WHERE id = ?');
    $stmt->execute([$id]);
    return $stmt->fetch();
  }

  public function create(array $data): int
  {
    $stmt = $this->db->prepare(
      'INSERT INTO medicos (nome, CRM, UFCRM) VALUES (:nome, :CRM, :UFCRM)'
    );
    $stmt->execute([
      ':nome'  => $data['nome'],
      ':CRM'   => $data['CRM'],
      ':UFCRM' => $data['UFCRM'],
    ]);
    return (int) $this->db->lastInsertId();
  }

  public function update(int $id, array $data): bool
  {
    $stmt = $this->db->prepare(
      'UPDATE medicos SET nome = :nome, CRM = :CRM, UFCRM = :UFCRM WHERE id = :id'
    );
    return $stmt->execute([
      ':nome'  => $data['nome'],
      ':CRM'   => $data['CRM'],
      ':UFCRM' => $data['UFCRM'],
      ':id'    => $id,
    ]);
  }

  public function delete(int $id): bool
  {
    $stmt = $this->db->prepare('DELETE FROM medicos WHERE id = ?');
    return $stmt->execute([$id]);
  }
}
