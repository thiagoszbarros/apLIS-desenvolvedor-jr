<?php
declare(strict_types=1);

namespace App\Config;

use PDO;

final class Connection
{
    private static ?PDO $instance = null;

    public static function getPdo(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $host = getenv('MYSQL_HOST') ?: 'mysql';
        $port = getenv('MYSQL_PORT') ?: '3306';
        $db   = getenv('MYSQL_DATABASE') ?: 'aplis';
        $user = getenv('MYSQL_USER') ?: 'aplis';
        $pass = getenv('MYSQL_PASSWORD') ?: 'aplis';

        self::$instance = new PDO(
            "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4",
            $user,
            $pass,
            [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ],
        );
        return self::$instance;
    }

    public static function setPdo(PDO $pdo): void
    {
        self::$instance = $pdo;
    }
}
