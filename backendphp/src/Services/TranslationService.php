<?php

namespace App\Services;

class TranslationService {
    private $lang;
    private $messages = [
        'pt' => [
            'created' => 'Médico criado com sucesso',
            'updated' => 'Médico atualizado com sucesso',
            'deleted' => 'Médico excluído com sucesso',
            'error'   => 'Erro ao processar solicitação',
            'not_found' => 'Médico não encontrado'
        ],
        'en' => [
            'created' => 'Doctor created successfully',
            'updated' => 'Doctor updated successfully',
            'deleted' => 'Doctor deleted successfully',
            'error'   => 'Error processing request',
            'not_found' => 'Doctor not found'
        ]
    ];

    public function __construct($acceptLanguageHeader) {
        // Detecta idioma (padrão pt)
        $this->lang = (strpos(strtolower($acceptLanguageHeader), 'en') !== false) ? 'en' : 'pt';
    }

    public function get($key) {
        return $this->messages[$this->lang][$key] ?? $key;
    }
}
