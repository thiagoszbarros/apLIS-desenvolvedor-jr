<?php
declare(strict_types=1);

namespace App\Services;

use PDO;
use RuntimeException;

final class Medico
{
    public function __construct(
        public readonly ?int $id,
        public readonly string $nome,
        public readonly string $crm,
        public readonly string $ufCrm,
    ) {
    }

    public static function fromRow(array $row): self
    {
        return new self(
            id:    isset($row['id']) ? (int) $row['id'] : null,
            nome:  (string) $row['nome'],
            crm:   (string) $row['crm'],
            ufCrm: (string) $row['uf_crm'],
        );
    }

    public function toArray(): array
    {
        return [
            'id'    => $this->id,
            'nome'  => $this->nome,
            'CRM'   => $this->crm,
            'UFCRM' => $this->ufCrm,
        ];
    }
}

final class ValidationException extends RuntimeException
{
    public function __construct(public readonly array $errors)
    {
        parent::__construct('Validation failed');
    }
}

final class MedicoService
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    public function list(): array
    {
        $stmt = $this->pdo->query('SELECT id, nome, crm, uf_crm FROM medicos ORDER BY id');
        $rows = $stmt ? $stmt->fetchAll() : [];
        return array_map(fn(array $row): Medico => Medico::fromRow($row), $rows);
    }

    public function find(int $id): ?Medico
    {
        $stmt = $this->pdo->prepare('SELECT id, nome, crm, uf_crm FROM medicos WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();
        return is_array($row) ? Medico::fromRow($row) : null;
    }

    public function create(array $data): Medico
    {
        $v = $this->validate($data);
        $stmt = $this->pdo->prepare(
            'INSERT INTO medicos (nome, crm, uf_crm) VALUES (:nome, :crm, :uf_crm)'
        );
        $stmt->execute(['nome' => $v['nome'], 'crm' => $v['crm'], 'uf_crm' => $v['ufCrm']]);
        $id = (int) $this->pdo->lastInsertId();
        return new Medico($id, $v['nome'], $v['crm'], $v['ufCrm']);
    }

    public function update(int $id, array $data): ?Medico
    {
        if ($this->find($id) === null) {
            return null;
        }
        $v = $this->validate($data);
        $stmt = $this->pdo->prepare(
            'UPDATE medicos SET nome = :nome, crm = :crm, uf_crm = :uf_crm WHERE id = :id'
        );
        $stmt->execute([
            'id'     => $id,
            'nome'   => $v['nome'],
            'crm'    => $v['crm'],
            'uf_crm' => $v['ufCrm'],
        ]);
        return new Medico($id, $v['nome'], $v['crm'], $v['ufCrm']);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare('DELETE FROM medicos WHERE id = :id');
        $stmt->execute(['id' => $id]);
        return $stmt->rowCount() > 0;
    }

    private function validate(array $data): array
    {
        $errors = [];

        $nome = trim((string)($data['nome'] ?? ''));
        if ($nome === '') {
            $errors[] = ['field' => 'nome', 'rule' => 'required'];
        } elseif (mb_strlen($nome) > 120) {
            $errors[] = ['field' => 'nome', 'rule' => 'max_length'];
        }

        $crm = trim((string)($data['CRM'] ?? $data['crm'] ?? ''));
        if ($crm === '') {
            $errors[] = ['field' => 'CRM', 'rule' => 'required'];
        } elseif (preg_match('/^\d{4,20}$/', $crm) !== 1) {
            $errors[] = ['field' => 'CRM', 'rule' => 'format'];
        }

        $ufCrm = strtoupper(trim((string)($data['UFCRM'] ?? $data['ufCrm'] ?? $data['uf_crm'] ?? '')));
        if ($ufCrm === '') {
            $errors[] = ['field' => 'UFCRM', 'rule' => 'required'];
        } elseif (preg_match('/^[A-Z]{2}$/', $ufCrm) !== 1) {
            $errors[] = ['field' => 'UFCRM', 'rule' => 'format'];
        }

        if (count($errors) > 0) {
            throw new ValidationException($errors);
        }

        return ['nome' => $nome, 'crm' => $crm, 'ufCrm' => $ufCrm];
    }
}
