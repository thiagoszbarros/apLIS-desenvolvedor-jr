<?php
namespace App\Controllers;

use App\Models\Medico;

class MedicoController {
    private $db;
    private $medico;

    public function __construct($db) {
        $this->db = $db;
        $this->medico = new Medico($db);
    }

    private function getMensagem($chave) {
        $lang = isset($_SERVER['HTTP_ACCEPT_LANGUAGE']) && strpos($_SERVER['HTTP_ACCEPT_LANGUAGE'], 'en') !== false ? 'en' : 'pt';
        
        $mensagens = [
            'pt' => [
                'criado' => 'Médico criado com sucesso',
                'erro_criar' => 'Erro ao criar médico',
                'atualizado' => 'Médico atualizado com sucesso',
                'erro_atualizar' => 'Erro ao atualizar médico',
                'deletado' => 'Médico removido com sucesso',
                'erro_deletar' => 'Erro ao remover médico',
                'incompleto' => 'Dados incompletos',
                'sem_id' => 'ID não fornecido'
            ],
            'en' => [
                'criado' => 'Doctor created successfully',
                'erro_criar' => 'Error creating doctor',
                'atualizado' => 'Doctor updated successfully',
                'erro_atualizar' => 'Error updating doctor',
                'deletado' => 'Doctor removed successfully',
                'erro_deletar' => 'Error removing doctor',
                'incompleto' => 'Incomplete data',
                'sem_id' => 'ID not provided'
            ]
        ];

        return $mensagens[$lang][$chave] ?? $mensagens['pt'][$chave];
    }

    public function listar() {
        $stmt = $this->medico->read();
        $medicos = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        http_response_code(200);
        echo json_encode($medicos);
    }

    public function criar($data) {
        if(!empty($data->nome) && !empty($data->CRM) && !empty($data->UFCRM)) {
            $this->medico->nome = $data->nome;
            $this->medico->CRM = $data->CRM;
            $this->medico->UFCRM = $data->UFCRM;

            if($this->medico->create()) {
                http_response_code(201);
                echo json_encode(["message" => $this->getMensagem('criado')]);
            } else {
                http_response_code(503);
                echo json_encode(["message" => $this->getMensagem('erro_criar')]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["message" => $this->getMensagem('incompleto')]);
        }
    }

    public function atualizar($data) {
        if(!empty($data->id) && !empty($data->nome) && !empty($data->CRM) && !empty($data->UFCRM)) {
            $this->medico->id = $data->id;
            $this->medico->nome = $data->nome;
            $this->medico->CRM = $data->CRM;
            $this->medico->UFCRM = $data->UFCRM;

            if($this->medico->update()) {
                http_response_code(200);
                echo json_encode(["message" => $this->getMensagem('atualizado')]);
            } else {
                http_response_code(503);
                echo json_encode(["message" => $this->getMensagem('erro_atualizar')]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["message" => $this->getMensagem('incompleto')]);
        }
    }

    public function deletar($id) {
        if(!empty($id)) {
            $this->medico->id = $id;

            if($this->medico->delete()) {
                http_response_code(200);
                echo json_encode(["message" => $this->getMensagem('deletado')]);
            } else {
                http_response_code(503);
                echo json_encode(["message" => $this->getMensagem('erro_deletar')]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["message" => $this->getMensagem('sem_id')]);
        }
    }
}