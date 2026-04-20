<?php

namespace Database;

use PDO;

class Connection
{
    public static function getConnection()
    {
        // Carregar variáveis de ambiente
        $host = getenv('DB_HOST');
        $port = getenv('DB_PORT');
        $dbname = getenv('DB_NAME');
        $user = getenv('DB_USER');
        $pass = getenv('DB_PASSWORD');

        try {
            return new PDO("mysql:host=$host;port=$port;dbname=$dbname;charset=utf8", $user, $pass);
        } catch (\PDOException $e) {
            throw new \Exception('Erro ao conectar ao banco de dados: ' . $e->getMessage());
        }
    }
}