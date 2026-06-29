<?php
namespace App\Modules\Service;

class ServiceService
{
    private ServiceRepository $repository;

    public function __construct()
    {
        $this->repository = new ServiceRepository();
    }

    public function getAll($search, $page, $limit, $sort, $dir)
    {
        return $this->repository->getAll($search, $page, $limit, $sort, $dir);
    }

    public function getById($id)
    {
        return $this->repository->getById($id);
    }

    public function insert($data)
    {
        return $this->repository->insert($data);
    }

    public function update($id, $data)
    {
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }

    // Additional methods for specific queries can be added here
    public function getExchangerData()
    {
        return $this->repository->getExchangerData();
    }

    public function getUsers()
    {
        return $this->repository->getUsers();
    }
}