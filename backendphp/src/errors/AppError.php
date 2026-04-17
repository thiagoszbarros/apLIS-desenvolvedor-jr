<?php

namespace App\errors;

class AppError extends \Exception
{
    public string $key;
    public int $status;

    public function __construct(string $key, int $status)
    {
        parent::__construct($key);
        $this->key = $key;
        $this->status = $status;
    }
}
