<?php

class Database
{
    private $connection;
    private $host;
    private $user;
    private $pass;
    private $db_name;
    private $port;

    public function __construct($host, $user, $pass, $db_name, $port = 3306)
    {
        $this->host = $host;
        $this->user = $user;
        $this->pass = $pass;
        $this->db_name = $db_name;
        $this->port = $port;

        $this->connect();
    }

    private function connect()
    {
        try {
            $this->connection = new mysqli(
                $this->host,
                $this->user,
                $this->pass,
                $this->db_name,
                $this->port
            );

            if ($this->connection->connect_error) {
                throw new Exception('Connection failed: ' . $this->connection->connect_error);
            }

            // Set charset
            $this->connection->set_charset('utf8mb4');
        } catch (Exception $e) {
            die('Database Connection Error: ' . $e->getMessage());
        }
    }

    public function getConnection()
    {
        return $this->connection;
    }

    public function close()
    {
        if ($this->connection) {
            $this->connection->close();
        }
    }

    public function query($sql)
    {
        $result = $this->connection->query($sql);
        if (!$result) {
            throw new Exception('Query failed: ' . $this->connection->error);
        }
        return $result;
    }

    public function prepare($sql)
    {
        $stmt = $this->connection->prepare($sql);
        if (!$stmt) {
            throw new Exception('Prepare failed: ' . $this->connection->error);
        }
        return $stmt;
    }

    public function createMedicosTable()
    {
        $sql = "
            CREATE TABLE IF NOT EXISTS medicos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nome VARCHAR(255) NOT NULL,
                CRM VARCHAR(255) NOT NULL UNIQUE,
                UFCRM VARCHAR(2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ";

        try {
            $this->query($sql);
            return true;
        } catch (Exception $e) {
            return false;
        }
    }
}
