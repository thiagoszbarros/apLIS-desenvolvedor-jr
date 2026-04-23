<?php
namespace App\Repositories;

use PDO;

class MedicoRepository {
    private PDO $pdo;
    
    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function findAll(): array {
        $statement = $this->pdo->query("SELECT id, nome, crm, uf_crm FROM medicos ORDER BY created_at DESC");
        return $statement->fetchAll(PDO::FETCH_ASSOC);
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
}
?>