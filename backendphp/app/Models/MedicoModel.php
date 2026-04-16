<?php
class MedicoModel {
    private $db;
    public function __construct() { $this->db = (new Database())->getConnection(); }

    public function findAll() {
        $stmt = $this->db->query("SELECT id, nome, crm as CRM, ufcrm as UFCRM FROM medicos ORDER BY id DESC");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create(array $data) {
        $stmt = $this->db->prepare("INSERT INTO medicos (nome, crm, ufcrm) VALUES (:nome, :crm, :ufcrm)");
        $stmt->execute($data);
        return ['id' => $this->db->lastInsertId(), ...$data];
    }

    public function update(int $id, array $data) {
        $fields = implode(', ', array_map(fn($k) => "$k = :$k", array_keys($data)));
        $stmt = $this->db->prepare("UPDATE medicos SET $fields WHERE id = :id");
        $stmt->execute(['id' => $id, ...$data]);
        return $stmt->rowCount() > 0;
    }

    public function delete(int $id) {
        $stmt = $this->db->prepare("DELETE FROM medicos WHERE id = :id");
        $stmt->execute(['id' => $id]);
        return $stmt->rowCount() > 0;
    }
}
