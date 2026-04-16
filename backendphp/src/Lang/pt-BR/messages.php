<?php
return [
    'medico' => [
        'created'   => 'Médico criado com sucesso',
        'updated'   => 'Médico atualizado com sucesso',
        'deleted'   => 'Médico removido com sucesso',
        'not_found' => 'Médico não encontrado',
        'conflict'  => 'Já existe um médico com esse CRM nessa UF',
    ],
    'validation' => [
        'failed' => 'Dados inválidos',
        'nome' => [
            'required'   => 'O nome é obrigatório',
            'max_length' => 'O nome deve ter no máximo 120 caracteres',
        ],
        'CRM' => [
            'required' => 'O CRM é obrigatório',
            'format'   => 'O CRM deve conter apenas dígitos (4 a 20)',
        ],
        'UFCRM' => [
            'required' => 'A UF do CRM é obrigatória',
            'format'   => 'A UF deve ter exatamente 2 letras',
        ],
    ],
    'request' => [
        'invalid_json' => 'Corpo da requisição com JSON inválido',
        'not_found'    => 'Rota não encontrada',
    ],
];
