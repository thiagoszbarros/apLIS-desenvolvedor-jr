<?php
declare(strict_types=1);

namespace App\Database;

use PDO;
use PDOException;
use RuntimeException;

final class Connection
{
    private static ?PDO $instance = null;

    public static function get(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $host = getenv('MYSQL_HOST') ?: 'mysql';
        $port = getenv('MYSQL_PORT') ?: '3306';
        $db   = getenv('MYSQL_DATABASE') ?: 'aplis';
        $user = getenv('MYSQL_USER') ?: 'aplis';
        $pass = getenv('MYSQL_PASSWORD') ?: 'aplis';

        $dsn = "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        // Retry no boot: o container do MySQL pode ficar alguns segundos
        // entre "started" e "aceitando conexoes".
        $lastError = null;
        for ($attempt = 1; $attempt <= 10; $attempt++) {
            try {
                self::$instance = new PDO($dsn, $user, $pass, $options);
                return self::$instance;
            } catch (PDOException $e) {
                $lastError = $e;
                sleep(1);
            }
        }

        throw new RuntimeException(
            'Nao conseguiu conectar no MySQL apos 10 tentativas: ' . ($lastError?->getMessage() ?? ''),
            0,
            $lastError,
        );
    }

    public static function set(PDO $pdo): void
    {
        self::$instance = $pdo;
    }

    public static function reset(): void
    {
        self::$instance = null;
    }
}
