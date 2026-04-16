<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Services\MedicoService;
use App\Services\ValidationException;
use PDOException;
use Symfony\Component\Translation\Translator;

/**
 * Retorna arrays { status, body } ao inves de escrever direto na saida.
 * Isso deixa o controller testavel sem precisar capturar o buffer de output.
 * O router em public/index.php converte { status, body } para resposta HTTP.
 */
final class MedicoController
{
    public function __construct(
        private readonly MedicoService $service,
        private readonly Translator $translator,
    ) {
    }

    /** @return array{status:int, body:mixed} */
    public function index(): array
    {
        $medicos = $this->service->list();
        return [
            'status' => 200,
            'body'   => array_map(fn($m) => $m->toArray(), $medicos),
        ];
    }

    /** @return array{status:int, body:mixed} */
    public function show(int $id): array
    {
        $medico = $this->service->find($id);
        if ($medico === null) {
            return $this->notFound();
        }
        return ['status' => 200, 'body' => $medico->toArray()];
    }

    /**
     * @param array<string,mixed> $body
     * @return array{status:int, body:mixed}
     */
    public function store(array $body): array
    {
        try {
            $medico = $this->service->create($body);
        } catch (ValidationException $e) {
            return $this->validationError($e);
        } catch (PDOException $e) {
            return $this->conflictOrRethrow($e);
        }
        return [
            'status' => 201,
            'body'   => [
                'message' => $this->translator->trans('medico.created'),
                'data'    => $medico->toArray(),
            ],
        ];
    }

    /**
     * @param array<string,mixed> $body
     * @return array{status:int, body:mixed}
     */
    public function update(int $id, array $body): array
    {
        try {
            $medico = $this->service->update($id, $body);
        } catch (ValidationException $e) {
            return $this->validationError($e);
        } catch (PDOException $e) {
            return $this->conflictOrRethrow($e);
        }
        if ($medico === null) {
            return $this->notFound();
        }
        return [
            'status' => 200,
            'body'   => [
                'message' => $this->translator->trans('medico.updated'),
                'data'    => $medico->toArray(),
            ],
        ];
    }

    /** @return array{status:int, body:mixed} */
    public function destroy(int $id): array
    {
        if (!$this->service->delete($id)) {
            return $this->notFound();
        }
        return [
            'status' => 200,
            'body'   => ['message' => $this->translator->trans('medico.deleted')],
        ];
    }

    /** @return array{status:int, body:mixed} */
    private function notFound(): array
    {
        return [
            'status' => 404,
            'body'   => [
                'error' => [
                    'code'    => 'NOT_FOUND',
                    'message' => $this->translator->trans('medico.not_found'),
                ],
            ],
        ];
    }

    /** @return array{status:int, body:mixed} */
    private function validationError(ValidationException $e): array
    {
        $details = [];
        foreach ($e->errors as $err) {
            $details[] = [
                'field'   => $err['field'],
                'message' => $this->translator->trans("validation.{$err['field']}.{$err['rule']}"),
            ];
        }
        return [
            'status' => 400,
            'body'   => [
                'error' => [
                    'code'    => 'VALIDATION_ERROR',
                    'message' => $this->translator->trans('validation.failed'),
                    'details' => $details,
                ],
            ],
        ];
    }

    /**
     * Converte violacao de unique (code 1062 do MySQL) em 409 Conflict;
     * qualquer outro erro de PDO e repropagado para o error handler global.
     *
     * @return array{status:int, body:mixed}
     */
    private function conflictOrRethrow(PDOException $e): array
    {
        if (($e->errorInfo[1] ?? null) === 1062) {
            return [
                'status' => 409,
                'body'   => [
                    'error' => [
                        'code'    => 'CONFLICT',
                        'message' => $this->translator->trans('medico.conflict'),
                    ],
                ],
            ];
        }
        throw $e;
    }
}
