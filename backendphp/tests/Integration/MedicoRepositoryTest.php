<?php
declare(strict_types=1);

use App\Repositories\MedicoRepository;

function buildRepo(): MedicoRepository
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
    return new MedicoRepository($pdo);
}

describe('MedicoRepository', function () {
    it('lista vazio quando nao ha medicos', function () {
        expect(buildRepo()->list())->toBe([]);
    });

    it('insere e recupera por id no formato da API', function () {
        $repo = buildRepo();
        $created = $repo->insert(['nome' => 'Joao da Silva', 'crm' => '123456', 'uf_crm' => 'CE']);
        expect($created)->toBe([
            'id'    => 1,
            'nome'  => 'Joao da Silva',
            'CRM'   => '123456',
            'UFCRM' => 'CE',
        ]);

        $found = $repo->find(1);
        expect($found['nome'])->toBe('Joao da Silva');
        expect($found['CRM'])->toBe('123456');
        expect($found['UFCRM'])->toBe('CE');
    });

    it('list retorna em ordem de id', function () {
        $repo = buildRepo();
        $repo->insert(['nome' => 'A', 'crm' => '111111', 'uf_crm' => 'SP']);
        $repo->insert(['nome' => 'B', 'crm' => '222222', 'uf_crm' => 'RJ']);
        $ids = array_column($repo->list(), 'id');
        expect($ids)->toBe([1, 2]);
    });

    it('atualiza um medico existente', function () {
        $repo = buildRepo();
        $created = $repo->insert(['nome' => 'X', 'crm' => '111111', 'uf_crm' => 'SP']);
        $updated = $repo->updateById($created['id'], ['nome' => 'Y', 'crm' => '222222', 'uf_crm' => 'RJ']);
        expect($updated['nome'])->toBe('Y');
        expect($repo->find($created['id'])['CRM'])->toBe('222222');
    });

    it('find retorna null para id inexistente', function () {
        expect(buildRepo()->find(999))->toBeNull();
    });

    it('deleteById retorna bool conforme existencia', function () {
        $repo = buildRepo();
        $m = $repo->insert(['nome' => 'X', 'crm' => '111111', 'uf_crm' => 'SP']);
        expect($repo->deleteById($m['id']))->toBeTrue();
        expect($repo->deleteById($m['id']))->toBeFalse();
    });

    it('insert lanca PDOException em CRM+UF duplicado', function () {
        $repo = buildRepo();
        $repo->insert(['nome' => 'A', 'crm' => '111111', 'uf_crm' => 'SP']);
        expect(fn() => $repo->insert(['nome' => 'B', 'crm' => '111111', 'uf_crm' => 'SP']))
            ->toThrow(PDOException::class);
    });
});
