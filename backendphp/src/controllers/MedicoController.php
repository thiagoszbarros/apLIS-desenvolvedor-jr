<?php
require_once __DIR__ . '/../models/Medico.php';

class MedicoController {
    private $medico;

    public function __construct($db) {
        $this->medico = new Medico($db);
    }

    // Função auxiliar para tradução
    private function getMensagens() {
        $idioma = isset($_SERVER['HTTP_ACCEPT_LANGUAGE']) ? $_SERVER['HTTP_ACCEPT_LANGUAGE'] : 'pt';
        
        if (strpos($idioma, 'en') !== false) {
            return [
                "criado" => "Doctor successfully registered!",
                "atualizado" => "Doctor successfully updated!",
                "removido" => "Doctor successfully removed!",
                "incompleto" => "Incomplete data.",
                "erro" => "Could not perform the operation."
            ];
        }
        
        return [
            "criado" => "Médico cadastrado com sucesso!",
            "atualizado" => "Médico atualizado com sucesso!",
            "removido" => "Médico excluído com sucesso!",
            "incompleto" => "Dados incompletos para a operação.",
            "erro" => "Não foi possível realizar a operação."
        ];
    }

    public function listar() {
        $stmt = $this->medico->ler();
        $num = $stmt->rowCount();
        $medicos_arr = array();

        if($num > 0) {
            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $medico_item = array(
                    "id" => $id,
                    "nome" => $nome,
                    "CRM" => $CRM,
                    "UFCRM" => $UFCRM
                );
                array_push($medicos_arr, $medico_item);
            }
        }
        http_response_code(200);
        echo json_encode($medicos_arr);
    }

    public function cadastrar($dados) {
        $msg = $this->getMensagens();

        if(!empty($dados->nome) && !empty($dados->CRM) && !empty($dados->UFCRM)) {
            $this->medico->nome = $dados->nome;
            $this->medico->CRM = $dados->CRM;
            $this->medico->UFCRM = $dados->UFCRM;

            if($this->medico->criar()) {
                http_response_code(201);
                echo json_encode($msg["criado"]);
            } else {
                http_response_code(503);
                echo json_encode(["mensagem" => $msg["erro"]]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["mensagem" => $msg["incompleto"]]);
        }
    }

    public function atualizar($id, $dados) {
        $msg = $this->getMensagens();
        $this->medico->id = $id;
        
        if(!empty($dados->nome) && !empty($dados->CRM) && !empty($dados->UFCRM)) {
            $this->medico->nome = $dados->nome;
            $this->medico->CRM = $dados->CRM;
            $this->medico->UFCRM = $dados->UFCRM;

            if($this->medico->atualizar()) {
                http_response_code(200);
                echo json_encode($msg["atualizado"]);
            } else {
                http_response_code(503);
                echo json_encode(["mensagem" => $msg["erro"]]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["mensagem" => $msg["incompleto"]]);
        }
    }

    public function deletar($id) {
        $msg = $this->getMensagens();
        $this->medico->id = $id;
        
        if($this->medico->deletar()) {
            http_response_code(200);
            echo json_encode($msg["removido"]);
        } else {
            http_response_code(503);
            echo json_encode(["mensagem" => $msg["erro"]]);
        }
    }
}
?>