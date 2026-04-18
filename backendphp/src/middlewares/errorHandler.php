<?php

namespace App\middlewares;

use App\config\I18n;
use App\errors\AppError;

function errorHandler(\Throwable $e, string $locale): void
{
    error_log($e->getMessage());

    if ($e instanceof AppError) {
        $status = $e->status;
        $message = I18n::translate($locale, $e->key);
    } else {
        $status = 500;
        $message = I18n::translate($locale, 'erro_interno');
    }

    http_response_code($status);
    echo json_encode(['error' => $message]);
}
