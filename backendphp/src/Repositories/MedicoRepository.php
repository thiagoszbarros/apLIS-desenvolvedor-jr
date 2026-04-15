<?php

namespace App\Repositories;

use PDO;

class MedicoRepository {
    private $conn;
    private $table_name = "medicos";

    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Busca médicos com paginação e ordenação
     */
    public function findAll(int $page, int $limit, string $sort = 'created_at', string $order = 'DESC') {
        $offset = ($page - 1) * $limit;

        // Validar colunas permitidas para evitar SQL Injection no ORDER BY
        $allowedSort = ['id', 'nome', 'CRM', 'UFCRM', 'created_at'];
        $sort = in_array($sort, $allowedSort) ? $sort : 'created_at';
        $order = (strtoupper($order) === 'ASC') ? 'ASC' : 'DESC';

        // Query para buscar dados
        $query = "SELECT id, nome, CRM, UFCRM FROM " . $this->table_name . " 
                  ORDER BY $sort $order 
                  LIMIT :limit OFFSET :offset";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
        $stmt->bindParam(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Query para contar total de registros
        $totalQuery = "SELECT COUNT(*) as total FROM " . $this->table_name;
        $totalStmt = $this->conn->prepare($totalQuery);
        $totalStmt->execute();
        $total = $totalStmt->fetch(PDO::FETCH_ASSOC)['total'];

        return [
            'data' => $data,
            'pagination' => [
                'total' => (int)$total,
                'page' => $page,
                'limit' => $limit,
                'total_pages' => ceil($total / $limit)
            ]
        ];
    }

    public function create(array $data) {
        $query = "INSERT INTO " . $this->table_name . " (nome, CRM, UFCRM) VALUES (:nome, :CRM, :UFCRM)";
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":nome", $data['nome']);
        $stmt->bindParam(":CRM", $data['CRM']);
        $stmt->bindParam(":UFCRM", $data['UFCRM']);

        if($stmt->execute()) {
            return $this->conn->lastInsertId();
        }
        return false;
    }

    public function update(int $id, array $data) {
        $query = "UPDATE " . $this->table_name . " SET nome=:nome, CRM=:CRM, UFCRM=:UFCRM WHERE id=:id";
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":nome", $data['nome']);
        $stmt->bindParam(":CRM", $data['CRM']);
        $stmt->bindParam(":UFCRM", $data['UFCRM']);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    public function delete(int $id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id=:id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);
        return $stmt->execute();
    }
}
