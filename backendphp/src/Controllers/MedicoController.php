<?php

namespace Controllers;

use Config\Database;
use PDO;

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../i18n.php';

/**
 * Controller responsável pela gestão completa de médicos (CRUD).
 *
 * Implementa o padrão MVC: concentra toda a lógica de negócio relacionada
 * a médicos, consumindo a classe Database para acesso ao MySQL via PDO.
 * Cada método retorna um array com 'status' (HTTP) e 'data' (payload JSON).
 */
class MedicoController {
    
    /**
     * Lista todos os médicos cadastrados no banco de dados.
     *
     * Executa um SELECT irrestrito na tabela 'medicos' e retorna
     * um array JSON com todos os registros.
     *
     * @return array{status: int, data: array, raw_array: bool}
     *         Status 200 com array de médicos.
     */
    public function index() {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM medicos");
        $medicos = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // O requisito solicita retornar um array de objetos
        return ['status' => 200, 'data' => $medicos, 'raw_array' => true];
    }

    /**
     * Exibe os detalhes de um médico específico pelo ID.
     *
     * Realiza um SELECT filtrado por ID (PRIMARY KEY). Retorna 404
     * quando o registro não é encontrado, garantindo respostas semânticas.
     *
     * @param int $id  ID do médico a ser exibido.
     * @return array{status: int, data: array}  200 com dados ou 404 com mensagem de erro.
     */
    public function show($id) {
        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT * FROM medicos WHERE id = ?");
        $stmt->execute([$id]);
        $medico = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($medico) {
            return ['status' => 200, 'data' => $medico];
        } else {
            return ['status' => 404, 'data' => ['error' => t('medico_not_found')]];
        }
    }

    /**
     * Cria um novo médico no banco de dados.
     *
     * Validações executadas antes da inserção:
     *   1. Campos obrigatórios: 'nome', 'CRM' e 'UFCRM' devem ser fornecidos.
     *   2. CRM deve conter exatamente 6 dígitos numéricos.
     *   3. Unicidade do CRM: impede duplicatas na tabela.
     *
     * @param array $data  Array associativo com 'nome', 'CRM' e 'UFCRM'.
     * @return array{status: int, data: mixed}  201 com mensagem de sucesso,
     *                                          ou 400/409 com mensagem de erro.
     */
    public function store($data) {
        // Validação básica de campos obrigatórios
        if (!isset($data['nome']) || !isset($data['CRM']) || !isset($data['UFCRM'])) {
            return ['status' => 400, 'data' => ['error' => t('invalid_data')]];
        }
        
        $db = Database::getConnection();

        // Validação estrita de 6 dígitos numéricos
        if (!preg_match('/^[0-9]{6}$/', $data['CRM'])) {
             return ['status' => 400, 'data' => ['error' => t('invalid_crm')]];
        }

        // Verifica se CRM já existe
        $stmtCheck = $db->prepare("SELECT id FROM medicos WHERE CRM = ?");
        $stmtCheck->execute([$data['CRM']]);
        if ($stmtCheck->fetch()) {
             return ['status' => 400, 'data' => ['error' => t('crm_exists')]];
        }

        $stmt = $db->prepare("INSERT INTO medicos (nome, CRM, UFCRM) VALUES (?, ?, ?)");
        $stmt->execute([$data['nome'], $data['CRM'], $data['UFCRM']]);

        // Retorna a mensagem de sucesso conforme especificado no desafio
        return ['status' => 201, 'data' => t('medico_created'), 'raw_string' => true];
    }

    /**
     * Atualiza parcialmente os dados de um médico existente.
     *
     * A query UPDATE é construída dinamicamente: apenas os campos fornecidos
     * no body da requisição são atualizados (PATCH-like), evitando sobrescrever
     * dados não intencionalmente. Antes da atualização:
     *   1. Verifica se o médico existe (404 se não).
     *   2. Valida o CRM (6 dígitos) caso seja informado.
     *   3. Verifica unicidade do CRM entre outros médicos.
     *
     * @param int   $id    ID do médico a ser atualizado.
     * @param array $data  Campos a atualizar: 'nome', 'CRM', 'UFCRM' (todos opcionais).
     * @return array{status: int, data: array}  200 com mensagem de sucesso,
     *                                          ou 400/404 com mensagem de erro.
     */
    public function update($id, $data) {
        $db = Database::getConnection();
        
        // Verifica se o médico existe
        $stmt = $db->prepare("SELECT id FROM medicos WHERE id = ?");
        $stmt->execute([$id]);
        if (!$stmt->fetch()) {
            return ['status' => 404, 'data' => ['error' => t('medico_not_found')]];
        }
        
        $nome = $data['nome'] ?? null;
        $CRM = $data['CRM'] ?? null;
        $UFCRM = $data['UFCRM'] ?? null;
        
        $updates = [];
        $params = [];
        
        // Montagem dinâmica da query
        if ($nome !== null) { $updates[] = "nome = ?"; $params[] = $nome; }
        // Verifica se CRM já existe noutro médico
        if ($CRM !== null) {
            if (!preg_match('/^[0-9]{6}$/', $CRM)) {
                return ['status' => 400, 'data' => ['error' => t('invalid_crm')]];
            }
            $stmtCheck = $db->prepare("SELECT id FROM medicos WHERE CRM = ? AND id != ?");
            $stmtCheck->execute([$CRM, $id]);
            if ($stmtCheck->fetch()) {
                return ['status' => 400, 'data' => ['error' => t('crm_exists_other')]];
            }
            $updates[] = "CRM = ?"; 
            $params[] = $CRM; 
        }
        if ($UFCRM !== null) { $updates[] = "UFCRM = ?"; $params[] = $UFCRM; }
        
        if (empty($updates)) {
            return ['status' => 400, 'data' => ['error' => t('invalid_data')]];
        }
        
        $params[] = $id;
        $sql = "UPDATE medicos SET " . implode(', ', $updates) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        
        return ['status' => 200, 'data' => ['message' => t('medico_updated')]];
    }

    /**
     * Remove permanentemente um médico do sistema.
     *
     * Antes de executar o DELETE, verifica se o ID existe para retornar
     * 404 com mensagem descritiva ao invés de silenciosamente não afetar
     * nenhuma linha.
     *
     * @param int $id  ID do médico a ser removido.
     * @return array{status: int, data: array}  200 com mensagem de sucesso,
     *                                          ou 404 com mensagem de erro.
     */
    public function destroy($id) {
        $db = Database::getConnection();
        
        // Verifica existência antes de deletar
        $stmt = $db->prepare("SELECT id FROM medicos WHERE id = ?");
        $stmt->execute([$id]);
        if (!$stmt->fetch()) {
            return ['status' => 404, 'data' => ['error' => t('medico_not_found')]];
        }

        $stmt = $db->prepare("DELETE FROM medicos WHERE id = ?");
        $stmt->execute([$id]);
        
        return ['status' => 200, 'data' => ['message' => t('medico_deleted')]];
    }
}
