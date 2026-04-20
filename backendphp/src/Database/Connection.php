<?php

namespace Database;

use PDO;

class Connection
{
    public static function getConnection()
    {
        // Carregar variáveis de ambiente
        $host = getenv('DB_HOST') ?: 'localhost';
        $port = getenv('DB_PORT') ?: '3306';
        $dbname = getenv('DB_NAME') ?: 'aplis';
        $user = getenv('DB_USER') ?: 'root';
        $pass = getenv('DB_PASSWORD') ?: '';

        try {
            return new PDO("mysql:host=$host;port=$port;dbname=$dbname;charset=utf8", $user, $pass);
        } catch (\PDOException $e) {
            throw new \Exception('Erro ao conectar ao banco de dados: ' . $e->getMessage());
        }
    }
}