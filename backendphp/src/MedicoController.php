<?php

class MedicoController
{
    private $db;

    public function __construct($database)
    {
        $this->db = $database;
    }

    public function getAllMedicos()
    {
        try {
            $sql = "SELECT id, nome, CRM, UFCRM FROM medicos ORDER BY id DESC";
            $result = $this->db->query($sql);

            $medicos = [];
            while ($row = $result->fetch_assoc()) {
                $medicos[] = [
                    'id' => (int)$row['id'],
                    'nome' => $row['nome'],
                    'CRM' => $row['CRM'],
                    'UFCRM' => $row['UFCRM']
                ];
            }

            return $medicos;
        } catch (Exception $e) {
            throw new Exception('Error fetching medicos: ' . $e->getMessage());
        }
    }

    public function getMedicoById($id)
    {
        try {
            $stmt = $this->db->prepare("SELECT id, nome, CRM, UFCRM FROM medicos WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();

            if ($result->num_rows > 0) {
                $row = $result->fetch_assoc();
                return [
                    'id' => (int)$row['id'],
                    'nome' => $row['nome'],
                    'CRM' => $row['CRM'],
                    'UFCRM' => $row['UFCRM']
                ];
            }

            return null;
        } catch (Exception $e) {
            throw new Exception('Error fetching medico: ' . $e->getMessage());
        }
    }

    public function createMedico($data)
    {
        try {
            // Validate input
            if (empty($data['nome']) || empty($data['CRM']) || empty($data['UFCRM'])) {
                throw new Exception('Missing required fields: nome, CRM, UFCRM');
            }

            $nome = trim($data['nome']);
            $crm = trim($data['CRM']);
            $ufcrm = strtoupper(trim($data['UFCRM']));

            // Validate UFCRM is 2 characters
            if (strlen($ufcrm) !== 2) {
                throw new Exception('UFCRM must be exactly 2 characters');
            }

            $stmt = $this->db->prepare("INSERT INTO medicos (nome, CRM, UFCRM) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $nome, $crm, $ufcrm);

            if ($stmt->execute()) {
                return [
                    'id' => $stmt->insert_id,
                    'nome' => $nome,
                    'CRM' => $crm,
                    'UFCRM' => $ufcrm
                ];
            }

            throw new Exception('Failed to create medico');
        } catch (Exception $e) {
            throw new Exception('Error creating medico: ' . $e->getMessage());
        }
    }

    public function updateMedico($id, $data)
    {
        try {
            // Validate input
            if (empty($data['nome']) && empty($data['CRM']) && empty($data['UFCRM'])) {
                throw new Exception('At least one field is required for update');
            }

            // Check if medico exists
            if (!$this->getMedicoById($id)) {
                throw new Exception('Medico not found');
            }

            $updates = [];
            $params = [];
            $types = '';

            if (!empty($data['nome'])) {
                $updates[] = "nome = ?";
                $params[] = trim($data['nome']);
                $types .= 's';
            }

            if (!empty($data['CRM'])) {
                $updates[] = "CRM = ?";
                $params[] = trim($data['CRM']);
                $types .= 's';
            }

            if (!empty($data['UFCRM'])) {
                $ufcrm = strtoupper(trim($data['UFCRM']));
                if (strlen($ufcrm) !== 2) {
                    throw new Exception('UFCRM must be exactly 2 characters');
                }
                $updates[] = "UFCRM = ?";
                $params[] = $ufcrm;
                $types .= 's';
            }

            $params[] = $id;
            $types .= 'i';

            $sql = "UPDATE medicos SET " . implode(", ", $updates) . " WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->bind_param($types, ...$params);

            if ($stmt->execute()) {
                return $this->getMedicoById($id);
            }

            throw new Exception('Failed to update medico');
        } catch (Exception $e) {
            throw new Exception('Error updating medico: ' . $e->getMessage());
        }
    }

    public function deleteMedico($id)
    {
        try {
            // Check if medico exists
            $medico = $this->getMedicoById($id);
            if (!$medico) {
                throw new Exception('Medico not found');
            }

            $stmt = $this->db->prepare("DELETE FROM medicos WHERE id = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                return ['message' => 'Médico deletado com sucesso'];
            }

            throw new Exception('Failed to delete medico');
        } catch (Exception $e) {
            throw new Exception('Error deleting medico: ' . $e->getMessage());
        }
    }
}
