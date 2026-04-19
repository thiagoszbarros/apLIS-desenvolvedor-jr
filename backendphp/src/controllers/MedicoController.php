<?php

require_once __DIR__ . '/../models/Medico.php';

class MedicoController {

    public function listar() {
        $model = new Medico();
        $dados = $model->getAll();

        echo json_encode($dados);
    }

    public function criar() {
        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data) {
            echo json_encode(["error" => "Dados inválidos"]);
            return;
        }

        $model = new Medico();
        $model->create($data);

        echo json_encode(["message" => "Médico criado com sucesso"]);
    }

    public function atualizar($id) {
        $data = json_decode(file_get_contents("php://input"), true);

        $model = new Medico();
        $model->update($id, $data);

        echo json_encode(["message" => "Médico atualizado com sucesso"]);
    }
    public function deletar($id) {
        $model = new Medico();
        $model->delete($id);

        echo json_encode(["message" => "Médico deletado com sucesso"]);
    }
}