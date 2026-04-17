<?php
declare(strict_types=1);

namespace App\Repositories;

use PDO;

final class MedicoRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    public function list(): array
    {
        $stmt = $this->pdo->query('SELECT id, nome, crm, uf_crm FROM medicos ORDER BY id');
        return array_map([self::class, 'toMedico'], $stmt ? $stmt->fetchAll() : []);
    }

    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT id, nome, crm, uf_crm FROM medicos WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();
        return is_array($row) ? self::toMedico($row) : null;
    }

    public function insert(array $data): array
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO medicos (nome, crm, uf_crm) VALUES (:nome, :crm, :uf_crm)',
        );
        $stmt->execute(['nome' => $data['nome'], 'crm' => $data['crm'], 'uf_crm' => $data['uf_crm']]);
        return [
            'id'    => (int) $this->pdo->lastInsertId(),
            'nome'  => $data['nome'],
            'CRM'   => $data['crm'],
            'UFCRM' => $data['uf_crm'],
        ];
    }

    public function updateById(int $id, array $data): array
    {
        $stmt = $this->pdo->prepare(
            'UPDATE medicos SET nome = :nome, crm = :crm, uf_crm = :uf_crm WHERE id = :id',
        );
        $stmt->execute([
            'id'     => $id,
            'nome'   => $data['nome'],
            'crm'    => $data['crm'],
            'uf_crm' => $data['uf_crm'],
        ]);
        return [
            'id'    => $id,
            'nome'  => $data['nome'],
            'CRM'   => $data['crm'],
            'UFCRM' => $data['uf_crm'],
        ];
    }

    public function deleteById(int $id): bool
    {
        $stmt = $this->pdo->prepare('DELETE FROM medicos WHERE id = :id');
        $stmt->execute(['id' => $id]);
        return $stmt->rowCount() > 0;
    }

    private static function toMedico(array $row): array
    {
        return [
            'id'    => (int) $row['id'],
            'nome'  => (string) $row['nome'],
            'CRM'   => (string) $row['crm'],
            'UFCRM' => (string) $row['uf_crm'],
        ];
    }
}
