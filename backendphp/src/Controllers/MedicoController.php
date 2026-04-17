<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Repositories\MedicoRepository;
use App\Services\Translator;
use PDOException;

final class MedicoController
{
    public function __construct(
        private readonly MedicoRepository $repo,
        private readonly Translator $t,
    ) {
    }

    public function index(): array
    {
        return ['status' => 200, 'body' => $this->repo->list()];
    }

    public function show(int $id): array
    {
        $medico = $this->repo->find($id);
        if ($medico === null) {
            return $this->notFound();
        }
        return ['status' => 200, 'body' => $medico];
    }

    public function store(array $body): array
    {
        $v = self::validate($body);
        if ($v['errors']) {
            return $this->validationError($v['errors']);
        }
        try {
            $medico = $this->repo->insert($v['data']);
        } catch (PDOException $e) {
            return $this->conflictOrRethrow($e);
        }
        return [
            'status' => 201,
            'body'   => ['message' => ($this->t)('created'), 'data' => $medico],
        ];
    }

    public function update(int $id, array $body): array
    {
        if ($this->repo->find($id) === null) {
            return $this->notFound();
        }
        $v = self::validate($body);
        if ($v['errors']) {
            return $this->validationError($v['errors']);
        }
        try {
            $medico = $this->repo->updateById($id, $v['data']);
        } catch (PDOException $e) {
            return $this->conflictOrRethrow($e);
        }
        return [
            'status' => 200,
            'body'   => ['message' => ($this->t)('updated'), 'data' => $medico],
        ];
    }

    public function destroy(int $id): array
    {
        if (!$this->repo->deleteById($id)) {
            return $this->notFound();
        }
        return ['status' => 200, 'body' => ['message' => ($this->t)('deleted')]];
    }

    public static function validate(array $body): array
    {
        $errors = [];

        $nome = trim((string) ($body['nome'] ?? ''));
        $crm  = trim((string) ($body['CRM'] ?? $body['crm'] ?? ''));
        $uf   = strtoupper(trim((string) ($body['UFCRM'] ?? $body['ufCrm'] ?? $body['uf_crm'] ?? '')));

        if ($nome === '') {
            $errors[] = ['field' => 'nome', 'rule' => 'required'];
        } elseif (mb_strlen($nome) > 120) {
            $errors[] = ['field' => 'nome', 'rule' => 'max_length'];
        }

        if ($crm === '') {
            $errors[] = ['field' => 'CRM', 'rule' => 'required'];
        } elseif (preg_match('/^\d{4,20}$/', $crm) !== 1) {
            $errors[] = ['field' => 'CRM', 'rule' => 'format'];
        }

        if ($uf === '') {
            $errors[] = ['field' => 'UFCRM', 'rule' => 'required'];
        } elseif (preg_match('/^[A-Z]{2}$/', $uf) !== 1) {
            $errors[] = ['field' => 'UFCRM', 'rule' => 'format'];
        }

        return [
            'data'   => ['nome' => $nome, 'crm' => $crm, 'uf_crm' => $uf],
            'errors' => $errors,
        ];
    }

    private function notFound(): array
    {
        return [
            'status' => 404,
            'body'   => ['error' => ['code' => 'NOT_FOUND', 'message' => ($this->t)('not_found')]],
        ];
    }

    private function validationError(array $errors): array
    {
        $details = array_map(
            fn(array $e): array => ['field' => $e['field'], 'message' => ($this->t)("{$e['field']}.{$e['rule']}")],
            $errors,
        );
        return [
            'status' => 400,
            'body'   => [
                'error' => [
                    'code'    => 'VALIDATION_ERROR',
                    'message' => ($this->t)('validation_failed'),
                    'details' => $details,
                ],
            ],
        ];
    }

    private function conflictOrRethrow(PDOException $e): array
    {
        if (($e->errorInfo[1] ?? null) !== 1062) {
            throw $e;
        }
        $message = ($this->t)('conflict');
        return [
            'status' => 409,
            'body'   => [
                'error' => [
                    'code'    => 'CONFLICT',
                    'message' => $message,
                    'details' => [['field' => 'CRM', 'message' => $message]],
                ],
            ],
        ];
    }
}
