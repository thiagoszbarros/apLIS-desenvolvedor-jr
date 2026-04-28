<?php

/**
 * @fileoverview Módulo de internacionalização (i18n) para o backend PHP.
 *
 * Provê a função t() que retorna mensagens de resposta da API traduzidas
 * com base no header HTTP 'Accept-Language' enviado pelo frontend.
 *
 * O frontend (api.js) envia este header automaticamente com o idioma ativo
 * do usuário armazenado no localStorage pelo react-i18next.
 *
 * Idiomas suportados:
 *   - 'pt' — Português (padrão quando o header está ausente ou não é 'en')
 *   - 'en' — Inglês (quando o header começa com 'en')
 *
 * Para adicionar um novo idioma:
 *   1. Adicione uma nova entrada no array $translations com o código ISO
 *   2. Ajuste a lógica de detecção de idioma na função t()
 */

/**
 * Retorna a tradução de uma chave de mensagem com base no idioma detectado.
 *
 * A variável $lang é estática: é calculada apenas na primeira chamada dentro
 * da requisição e reutilizada nas chamadas subsequentes (cache por requisição).
 * Isso evita repetir a leitura do header a cada chamada ao longo da requisição.
 *
 * @param string $key  Chave do dicionário de tradução (ex: 'medico_created').
 * @return string      Mensagem traduzida, ou a própria $key se não encontrada.
 *
 * @example
 *   t('medico_created');        // 'Médico criado com sucesso' (PT)
 *   t('medico_not_found');      // 'Doctor not found' (EN)
 */
function t($key) {
    // $lang é estática: detectada uma vez na primeira chamada e reutilizada
    static $lang = null;

    if ($lang === null) {
        // Lê o header Accept-Language enviado pelo frontend (padrão: pt-BR)
        $accept = isset($_SERVER['HTTP_ACCEPT_LANGUAGE']) ? $_SERVER['HTTP_ACCEPT_LANGUAGE'] : 'pt-BR';

        // Se o idioma começa com 'en' (ex: 'en', 'en-US', 'en-GB'), usa inglês
        if (strpos(strtolower($accept), 'en') === 0) {
            $lang = 'en';
        } else {
            // Qualquer outro idioma cai para português como padrão
            $lang = 'pt';
        }
    }

    /**
     * Dicionário de traduções indexado por [idioma][chave].
     * Definido dentro da função para evitar poluição do escopo global.
     *
     * Chaves disponíveis:
     *   medico_created    — Resposta de POST /medicos bem-sucedido
     *   medico_updated    — Resposta de PUT /medicos/{id} bem-sucedido
     *   medico_deleted    — Resposta de DELETE /medicos/{id} bem-sucedido
     *   medico_not_found  — Erro 404 quando o médico não existe
     *   invalid_data      — Erro 400 para dados ausentes ou inválidos
     *   route_not_found   — Erro 404 para rotas não mapeadas no index.php
     */
    $translations = [
        'pt' => [
            'medico_created'   => 'Médico criado com sucesso',
            'medico_updated'   => 'Médico atualizado com sucesso',
            'medico_deleted'   => 'Médico excluído com sucesso',
            'medico_not_found' => 'Médico não encontrado',
            'invalid_data'     => 'Dados inválidos',
            'route_not_found'  => 'Rota não encontrada',
            'invalid_crm'      => 'O CRM deve conter exatamente 6 números.',
            'crm_exists'       => 'O CRM informado já existe em nosso sistema.',
            'crm_exists_other' => 'Este CRM já consta em outro médico.'
        ],
        'en' => [
            'medico_created'   => 'Doctor created successfully',
            'medico_updated'   => 'Doctor updated successfully',
            'medico_deleted'   => 'Doctor deleted successfully',
            'medico_not_found' => 'Doctor not found',
            'invalid_data'     => 'Invalid data',
            'route_not_found'  => 'Route not found',
            'invalid_crm'      => 'CRM must contain exactly 6 digits.',
            'crm_exists'       => 'The provided CRM already exists in our system.',
            'crm_exists_other' => 'This CRM is already assigned to another doctor.'
        ]
    ];

    // Retorna a tradução encontrada; se a chave não existir, retorna a própria chave
    return $translations[$lang][$key] ?? $key;
}
