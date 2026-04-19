<?php

class Medico {
    private $conn;
    private $table_name = "medicos";

    // Propriedades do Médico
    public $id;
    public $nome;
    public $CRM;
    public $UFCRM;

    public function __construct($db) {
        $this->conn = $db;
    }
    // Método para ler os médicos (GET)
    public function ler() {
        $query = "SELECT id, nome, CRM, UFCRM FROM " . $this->table_name . " ORDER BY id DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }
    // Método para criar um médico (POST)
    public function criar() {
        $query = "INSERT INTO " . $this->table_name . " SET nome=:nome, CRM=:CRM, UFCRM=:UFCRM";
        $stmt = $this->conn->prepare($query);

        // Limpeza básica e Bind dos parâmetros para evitar SQL Injection
        $this->nome = htmlspecialchars(strip_tags($this->nome));
        $this->CRM = htmlspecialchars(strip_tags($this->CRM));
        $this->UFCRM = htmlspecialchars(strip_tags($this->UFCRM));

        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":CRM", $this->CRM);
        $stmt->bindParam(":UFCRM", $this->UFCRM);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Método para atualizar um médico (PUT)
    public function atualizar() {
        $query = "UPDATE " . $this->table_name . " SET nome=:nome, CRM=:CRM, UFCRM=:UFCRM WHERE id=:id";
        $stmt = $this->conn->prepare($query);

        // Limpeza dos dados
        $this->nome = htmlspecialchars(strip_tags($this->nome));
        $this->CRM = htmlspecialchars(strip_tags($this->CRM));
        $this->UFCRM = htmlspecialchars(strip_tags($this->UFCRM));
        $this->id = htmlspecialchars(strip_tags($this->id));

        // Bind dos parâmetros
        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":CRM", $this->CRM);
        $stmt->bindParam(":UFCRM", $this->UFCRM);
        $stmt->bindParam(":id", $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Método para deletar um médico (DELETE)
    public function deletar() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);

        $this->id = htmlspecialchars(strip_tags($this->id));
        $stmt->bindParam(":id", $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }
}