<?php

namespace App\models;

use App\config\Database;
use PDO;

class MedicosModel
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    public function findAll(): array
    {
        $stmt = $this->db->query('SELECT * FROM medicos');
        return $stmt->fetchAll();
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare('SELECT * FROM medicos WHERE id = ?');
        $stmt->execute([$id]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function create(array $data): array
    {
        $stmt = $this->db->prepare(
            'INSERT INTO medicos (nome, CRM, UFCRM) VALUES (?, ?, ?)'
        );
        $stmt->execute([$data['nome'], $data['CRM'], $data['UFCRM']]);
        $id = (int) $this->db->lastInsertId();
        return $this->findById($id);
    }

    public function update(int $id, array $data): array
    {
        $stmt = $this->db->prepare(
            'UPDATE medicos SET nome = ?, CRM = ?, UFCRM = ? WHERE id = ?'
        );
        $stmt->execute([$data['nome'], $data['CRM'], $data['UFCRM'], $id]);
        return $this->findById($id);
    }

    public function delete(int $id): void
    {
        $stmt = $this->db->prepare('DELETE FROM medicos WHERE id = ?');
        $stmt->execute([$id]);
    }
}
