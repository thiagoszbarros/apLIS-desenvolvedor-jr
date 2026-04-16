<?php
declare(strict_types=1);

use App\Services\Medico;
use App\Services\MedicoService;
use App\Services\ValidationException;

// Cada teste recebe um PDO SQLite em memoria com o schema equivalente ao MySQL.
// Evita mock de PDO (fragil) e Testcontainers (dependencia pesada para teste unitario).
function buildSqliteService(): MedicoService
{
    $pdo = new PDO('sqlite::memory:');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('CREATE TABLE medicos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        crm TEXT NOT NULL,
        uf_crm TEXT NOT NULL,
        UNIQUE (crm, uf_crm)
    )');
    return new MedicoService($pdo);
}

describe('MedicoService', function () {
    it('lista vazio quando nao ha medicos', function () {
        expect(buildSqliteService()->list())->toBe([]);
    });

    it('cria um medico e recupera pelo id', function () {
        $service = buildSqliteService();
        $medico = $service->create([
            'nome'  => 'Joao da Silva',
            'CRM'   => '123456',
            'UFCRM' => 'CE',
        ]);
        expect($medico)->toBeInstanceOf(Medico::class);
        expect($medico->id)->toBeInt();

        $found = $service->find($medico->id);
        expect($found)->not->toBeNull();
        expect($found->nome)->toBe('Joao da Silva');
        expect($found->crm)->toBe('123456');
        expect($found->ufCrm)->toBe('CE');
    });

    it('list retorna em ordem de id', function () {
        $service = buildSqliteService();
        $service->create(['nome' => 'A', 'CRM' => '111111', 'UFCRM' => 'SP']);
        $service->create(['nome' => 'B', 'CRM' => '222222', 'UFCRM' => 'RJ']);
        $ids = array_map(fn(Medico $m) => $m->id, $service->list());
        expect($ids)->toBe([1, 2]);
    });

    it('atualiza um medico existente', function () {
        $service = buildSqliteService();
        $m = $service->create(['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'SP']);
        $updated = $service->update($m->id, ['nome' => 'Y', 'CRM' => '222222', 'UFCRM' => 'RJ']);
        expect($updated)->not->toBeNull();
        expect($updated->nome)->toBe('Y');
        expect($service->find($m->id)->crm)->toBe('222222');
    });

    it('retorna null ao atualizar id inexistente', function () {
        $service = buildSqliteService();
        $result = $service->update(999, ['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'SP']);
        expect($result)->toBeNull();
    });

    it('deleta e retorna bool conforme existencia', function () {
        $service = buildSqliteService();
        $m = $service->create(['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'SP']);
        expect($service->delete($m->id))->toBeTrue();
        expect($service->delete($m->id))->toBeFalse();
    });

    it('aceita CRM tanto em chave CRM quanto crm (compatibilidade de payload)', function () {
        $service = buildSqliteService();
        $m = $service->create(['nome' => 'X', 'crm' => '111111', 'ufCrm' => 'SP']);
        expect($m->crm)->toBe('111111');
        expect($m->ufCrm)->toBe('SP');
    });

    it('normaliza UFCRM para upper-case', function () {
        $service = buildSqliteService();
        $m = $service->create(['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'sp']);
        expect($m->ufCrm)->toBe('SP');
    });

    it('lanca ValidationException para nome vazio', function () {
        $service = buildSqliteService();
        expect(fn() => $service->create(['CRM' => '111111', 'UFCRM' => 'SP']))
            ->toThrow(ValidationException::class);
    });

    it('lanca ValidationException para CRM invalido', function () {
        $service = buildSqliteService();
        expect(fn() => $service->create(['nome' => 'X', 'CRM' => 'abc', 'UFCRM' => 'SP']))
            ->toThrow(ValidationException::class);
    });

    it('lanca ValidationException para UFCRM invalido', function () {
        $service = buildSqliteService();
        expect(fn() => $service->create(['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'ZZZ']))
            ->toThrow(ValidationException::class);
    });

    it('agrega todos os erros de validacao numa so excecao', function () {
        $service = buildSqliteService();
        $caught = null;
        try {
            $service->create(['nome' => '', 'CRM' => '', 'UFCRM' => '']);
        } catch (ValidationException $e) {
            $caught = $e;
        }
        expect($caught)->not->toBeNull();
        expect($caught->errors)->toHaveCount(3);
    });
});

describe('Medico (value object)', function () {
    it('toArray mapeia snake_case do banco para camelCase/upper da API', function () {
        $medico = Medico::fromRow(['id' => 7, 'nome' => 'A', 'crm' => '1234', 'uf_crm' => 'CE']);
        expect($medico->toArray())->toBe([
            'id'    => 7,
            'nome'  => 'A',
            'CRM'   => '1234',
            'UFCRM' => 'CE',
        ]);
    });
});
