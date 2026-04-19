<?php

class Medico {

    private $conn;

    public function __construct() {
        $this->conn = new PDO("mysql:host=localhost;dbname=teste_fullstack", "root", "");
    }

    public function getAll() {
        $stmt = $this->conn->query("SELECT * FROM medicos");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $stmt = $this->conn->prepare(
            "INSERT INTO medicos (nome, CRM, UFCRM) VALUES (?, ?, ?)"
        );

        $stmt->execute([
            $data['nome'],
            $data['CRM'],
            $data['UFCRM']
        ]);
    }
    public function update($id, $data) {
        $stmt = $this->conn->prepare(
            "UPDATE medicos SET nome = ?, CRM = ?, UFCRM = ? WHERE id = ?"
        );

        $stmt->execute([
            $data['nome'],
            $data['CRM'],
            $data['UFCRM'],
            $id
        ]);
    }

    public function delete($id) {
        $stmt = $this->conn->prepare("DELETE FROM medicos WHERE id = ?");
        $stmt->execute([$id]);
    }

}