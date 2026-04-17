<?php
namespace App\Models;

class Medico {
    private $conn;
    private $table_name = "medicos";

    public $id;
    public $nome;
    public $CRM;
    public $UFCRM;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function read() {
        $query = "SELECT * FROM " . $this->table_name;
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " SET nome=:nome, CRM=:CRM, UFCRM=:UFCRM";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":CRM", $this->CRM);
        $stmt->bindParam(":UFCRM", $this->UFCRM);
        return $stmt->execute();
    }

    public function update() {
        $query = "UPDATE " . $this->table_name . " SET nome=:nome, CRM=:CRM, UFCRM=:UFCRM WHERE id=:id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $this->id);
        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":CRM", $this->CRM);
        $stmt->bindParam(":UFCRM", $this->UFCRM);
        return $stmt->execute();
    }

    public function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id=:id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $this->id);
        return $stmt->execute();
    }
}