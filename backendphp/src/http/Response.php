<?php
namespace App\Http;

class Response {
    public static function jsonResponse($data, $errors = null, int $statusCode = 200): void {
        header('Content-Type: application/json');
        http_response_code($statusCode);

        $json = json_encode([
            'data' => $data,
            'errors' => $errors
        ]);


        if ($json === false) {
            http_response_code(500);
            echo '{"data":null,"errors":["Erro ao serializar resposta"]}';
            return;
        }

        echo $json;
    }

    public static function error(string $message, int $statusCode = 500): void {
        self::jsonResponse(null, [$message], $statusCode);
    }
}
?>