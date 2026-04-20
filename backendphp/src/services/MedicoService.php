<?php
namespace App\Services;

use App\Repositories\MedicoRepository;
use App\Database\Connection;

class MedicoService {
    private MedicoRepository $repository;

    public function __construct() {
        $pdo = Connection::create();
        $this->repository = new MedicoRepository($pdo);
    }

    public function findAll(): array {
        return $this->repository->findAll();
    }

    public function create(array $data): void {
        $this->validate($data);

        $this->repository->create($data);
    }

    private function validate(array $data): void {
        if (empty($data['nome'])) {
            throw new \InvalidArgumentException('Nome é obrigatório');
        }

        if (empty($data['crm'])) {
            throw new \InvalidArgumentException('CRM é obrigatório');
        }

        if (empty($data['uf_crm'])) {
            throw new \InvalidArgumentException('UF do CRM é obrigatória');
        }

        if (strlen($data['uf_crm']) !== 2) {
            throw new \InvalidArgumentException('UF deve ter 2 caracteres');
        }
    }
}
?>