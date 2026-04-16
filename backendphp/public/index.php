<?php
declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

use App\Controllers\MedicoController;
use App\Database\Connection;
use App\Services\MedicoService;
use Symfony\Component\Translation\Translator;
use Symfony\Component\Translation\Loader\PhpFileLoader;

// ---------------------------------------------------------------------------
// Front-controller unico: router + middlewares (CORS, JSON body, i18n, erro)
// + wiring dos componentes MVC. Mantemos tudo aqui para reduzir contagem de
// arquivos sem sacrificar a leitura (~90 linhas).
// ---------------------------------------------------------------------------

// Qualquer warning/notice vira excecao — evita responses "sujas".
set_error_handler(static function (int $severity, string $message, string $file, int $line): bool {
    throw new ErrorException($message, 0, $severity, $file, $line);
});

// CORS (API publica no contexto do teste).
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept-Language');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    return;
}

// i18n: escolhe o locale a partir do Accept-Language e monta o translator.
$locale = pick_locale($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '', ['pt-BR', 'en'], getenv('APP_DEFAULT_LOCALE') ?: 'pt-BR');
$translator = new Translator($locale);
$translator->setFallbackLocales(['pt-BR']);
$translator->addLoader('php', new PhpFileLoader());
$translator->addResource('php', __DIR__ . '/../src/Lang/pt-BR/messages.php', 'pt-BR');
$translator->addResource('php', __DIR__ . '/../src/Lang/en/messages.php', 'en');

// Dispatch
try {
    $method = strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    $path   = parse_url((string)($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/';
    $path   = $path === '/' ? '/' : rtrim($path, '/');

    if ($method === 'GET' && $path === '/health') {
        respond(200, ['status' => 'ok']);
    }

    $pdo        = Connection::get();
    $service    = new MedicoService($pdo);
    $controller = new MedicoController($service, $translator);

    if ($method === 'GET' && $path === '/api/v1/medicos') {
        $r = $controller->index();
    } elseif ($method === 'GET' && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1) {
        $r = $controller->show((int)$m[1]);
    } elseif ($method === 'POST' && $path === '/api/v1/medicos') {
        $r = $controller->store(parse_json_body());
    } elseif ($method === 'PUT' && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1) {
        $r = $controller->update((int)$m[1], parse_json_body());
    } elseif ($method === 'DELETE' && preg_match('#^/api/v1/medicos/(\d+)$#', $path, $m) === 1) {
        $r = $controller->destroy((int)$m[1]);
    } else {
        $r = [
            'status' => 404,
            'body'   => ['error' => ['code' => 'NOT_FOUND', 'message' => $translator->trans('request.not_found')]],
        ];
    }

    respond($r['status'], $r['body']);
} catch (JsonException) {
    respond(400, ['error' => ['code' => 'INVALID_JSON', 'message' => $translator->trans('request.invalid_json')]]);
} catch (Throwable $e) {
    error_log(sprintf('[%s] %s in %s:%d', $e::class, $e->getMessage(), $e->getFile(), $e->getLine()));
    respond(500, ['error' => ['code' => 'INTERNAL_ERROR', 'message' => 'Internal server error']]);
}

// ---------------------------------------------------------------------------
// Helpers (funcoes soltas — evitam criar mais uma classe "Middleware")
// ---------------------------------------------------------------------------

function respond(int $status, mixed $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

/** @return array<string,mixed> */
function parse_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') {
        return [];
    }
    $decoded = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    return is_array($decoded) ? $decoded : [];
}

/**
 * Faz o match basico do Accept-Language contra a lista de locales suportados.
 * Considera o parametro `q=` e aceita prefixo de lingua (ex.: `pt` casa com `pt-BR`).
 *
 * @param list<string> $supported
 */
function pick_locale(string $header, array $supported, string $default): string
{
    $header = trim($header);
    if ($header === '') {
        return $default;
    }

    $candidates = [];
    foreach (explode(',', $header) as $part) {
        $bits = explode(';', trim($part));
        $tag  = strtolower(trim($bits[0]));
        $q    = 1.0;
        foreach (array_slice($bits, 1) as $param) {
            $pair = explode('=', $param);
            if (trim($pair[0]) === 'q' && isset($pair[1])) {
                $q = (float) $pair[1];
            }
        }
        if ($tag !== '') {
            $candidates[] = ['tag' => $tag, 'q' => $q];
        }
    }
    usort($candidates, static fn(array $a, array $b): int => $b['q'] <=> $a['q']);

    foreach ($candidates as $c) {
        foreach ($supported as $s) {
            $lower = strtolower($s);
            if ($lower === $c['tag']) {
                return $s;
            }
            $prefix = explode('-', $lower)[0];
            if ($prefix === $c['tag'] || str_starts_with($c['tag'], $prefix . '-')) {
                return $s;
            }
        }
    }
    return $default;
}
