<?php
namespace App\Services;

use App\Repositories\MedicoRepository;
use App\Database\Connection;
use App\Exceptions\NotFoundException;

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

    public function update(int $id, array $data): void {
        $this->validate($data);

        $this->repository->update($id, $data);
    }

    public function delete(int $id): void {
        $this->repository->delete($id);
    }

    private function validate(array $data): void {
        if (empty($data['nome'])) {
            throw new \InvalidArgumentException('Nome é obrigatório');
        }

        if (empty($data['crm']) || !ctype_digit($data['crm'])) {
            throw new \InvalidArgumentException('CRM deve conter apenas números');
        }

        if (strlen($data['crm']) < 4 || strlen($data['crm']) > 10) {
            throw new \InvalidArgumentException('CRM deve ter entre 4 e 10 dígitos');
        }

        $ufs = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];

        if (empty($data['uf_crm']) || !in_array(strtoupper($data['uf_crm']), $ufs)) {
            throw new \InvalidArgumentException('UF inválida');
        }
    }
}
?>