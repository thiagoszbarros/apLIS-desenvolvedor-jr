<?php
namespace App\Http;

class Response {
    public static function jsonResponse($data, $errors = null, int $statusCode = 200): void {
        header('Content-Type: application/json');
        http_response_code($statusCode);

        echo json_encode([
            'data' => $data,
            'errors' => $errors
        ]);
    }
}
?>