<?php

namespace Config;

use PDO;
use PDOException;

/**
 * Classe responsável pela conexão com o banco de dados MySQL utilizando PDO.
 */
class Database {
    private static $connection = null;

    /**
     * Retorna uma instância única da conexão (Singleton).
     */
    public static function getConnection() {
        if (self::$connection === null) {
            // Obtém as configurações do ambiente (.env) ou usa padrões
            $host = getenv('DB_HOST') ?: 'localhost';
            $port = getenv('DB_PORT') ?: '3306';
            $db   = getenv('DB_NAME') ?: 'clinica';
            $user = getenv('DB_USER') ?: 'root';
            // A senha carregada para este ambiente é @Ed0livers
            $pass = getenv('DB_PASS') ?: 'root';

            $dsn = "mysql:host=$host;port=$port;dbname=$db;charset=utf8mb4";
            
            try {
                self::$connection = new PDO($dsn, $user, $pass);
                // Ativa o lançamento de exceções em caso de erro
                self::$connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                // Define o fetch padrão como array associativo
                self::$connection->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            } catch (PDOException $e) {
                // Caso a conexão falhe, retorna um erro estruturado em JSON
                http_response_code(500);
                header('Content-Type: application/json');
                echo json_encode(['error' => 'Falha na conexão com o banco de dados: ' . $e->getMessage()]);
                exit;
            }
        }
        return self::$connection;
    }
}
