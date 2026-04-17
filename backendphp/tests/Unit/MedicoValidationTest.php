<?php
declare(strict_types=1);

use App\Controllers\MedicoController;

describe('MedicoController::validate', function () {
    it('aceita payload valido e normaliza UF para upper', function () {
        $v = MedicoController::validate(['nome' => 'Joao', 'CRM' => '123456', 'UFCRM' => 'ce']);
        expect($v['errors'])->toBe([]);
        expect($v['data'])->toBe(['nome' => 'Joao', 'crm' => '123456', 'uf_crm' => 'CE']);
    });

    it('aceita chaves alternativas (crm, ufCrm, uf_crm)', function () {
        $v = MedicoController::validate(['nome' => 'X', 'crm' => '111111', 'ufCrm' => 'SP']);
        expect($v['errors'])->toBe([]);
        expect($v['data'])->toBe(['nome' => 'X', 'crm' => '111111', 'uf_crm' => 'SP']);
    });

    it('rejeita nome vazio com rule required', function () {
        $v = MedicoController::validate(['CRM' => '111111', 'UFCRM' => 'SP']);
        expect($v['errors'])->toContain(['field' => 'nome', 'rule' => 'required']);
    });

    it('rejeita CRM em formato invalido', function () {
        $v = MedicoController::validate(['nome' => 'X', 'CRM' => 'abc', 'UFCRM' => 'SP']);
        expect($v['errors'])->toContain(['field' => 'CRM', 'rule' => 'format']);
    });

    it('rejeita UFCRM em formato invalido', function () {
        $v = MedicoController::validate(['nome' => 'X', 'CRM' => '111111', 'UFCRM' => 'ZZZ']);
        expect($v['errors'])->toContain(['field' => 'UFCRM', 'rule' => 'format']);
    });

    it('agrega multiplos erros quando varios campos estao invalidos', function () {
        $v = MedicoController::validate(['nome' => '', 'CRM' => '', 'UFCRM' => '']);
        expect($v['errors'])->toHaveCount(3);
    });

    it('rejeita nome com mais de 120 caracteres', function () {
        $v = MedicoController::validate(['nome' => str_repeat('a', 121), 'CRM' => '111111', 'UFCRM' => 'SP']);
        expect($v['errors'])->toContain(['field' => 'nome', 'rule' => 'max_length']);
    });
});
