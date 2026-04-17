<?php
declare(strict_types=1);

namespace App\Services;

final class Translator
{
    private readonly array $bundle;
    private readonly array $fallback;

    public function __construct(?string $language)
    {
        $lang = str_starts_with(strtolower(trim($language ?? '')), 'en') ? 'en' : 'pt-BR';
        $this->bundle   = require __DIR__ . "/Lang/{$lang}.php";
        $this->fallback = require __DIR__ . '/Lang/pt-BR.php';
    }

    public function __invoke(string $key): string
    {
        return $this->bundle[$key] ?? $this->fallback[$key] ?? $key;
    }
}
