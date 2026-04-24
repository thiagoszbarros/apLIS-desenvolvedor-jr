<?php
namespace App\Repositories;

use PDO;
use App\Exceptions\NotFoundException;

// Acho que muito desse código pode ser refatorado pra evitar repetição
class MedicoRepository {
    private PDO $pdo;
    
    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function findAll(): array {
        $statement = $this->pdo->query("SELECT id, nome, crm, uf_crm FROM medicos ORDER BY created_at DESC");

        return array_map(fn($m) => [
            'id' => $m['id'],
            'nome' => $m['nome'],
            'CRM' => $m['crm'],
            'UFCRM' => $m['uf_crm']
        ], $statement->fetchAll());
    }

    public function create(array $data): void {
        $statement = $this->pdo->prepare("INSERT INTO medicos (nome, crm, uf_crm) VALUES (:nome, :crm, :uf_crm)");
        try {
            $statement->execute([
                ':nome' => $data['nome'],
                ':crm' => $data['crm'],
                ':uf_crm' => $data['uf_crm']
            ]);
        } catch (\PDOException $e) {
            throw new \Exception('Erro ao criar médico', 0, $e);
        }
    }

    public function update(int $id, array $data): void {
        $statement = $this->pdo->prepare(
            "UPDATE medicos
            SET nome = :nome, crm = :crm, uf_crm = :uf_crm
            WHERE id = :id"
        );

        $statement->execute([
            ':id' => $id,
            ':nome' => $data['nome'],
            ':crm' => $data['crm'],
            ':uf_crm' => $data['uf_crm']
        ]);

        if ($statement->rowCount() === 0) {
            throw new NotFoundException('Médico não encontrado');
        }
    }

    public function delete(int $id): void {
        $statement = $this->pdo->prepare(
            "DELETE FROM medicos WHERE id = :id"
        );
        
        $statement->execute([':id' => $id]);

        if ($statement->rowCount() === 0) {
            throw new NotFoundException('Médico não encontrado');
        }
    }
}
?>