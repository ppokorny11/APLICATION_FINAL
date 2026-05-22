<?php
namespace App\Modules\Settings;

class SettingService {

    private SettingRepository $repo;

    public function __construct()
    {
        $this->repo = new SettingRepository();
    }

    // ROLES
    public function insertRoles($data)
    {
        return $this->repo->insertRoles($data);
    }

    public function updateRoles($id, $data)
    {
        return $this->repo->updateRoles($id, $data);
    }

    public function getAllRoles()
    {
        return $this->repo->getAllRoles();
    }

    public function getRoleById($id)
    {
        return $this->repo->getRoleById($id);
    }

    public function deleteRole($id)
    {
        return $this->repo->deleteRole($id);
    }

    public function activeRole($id)
    {
        return $this->repo->activeRole($id);
    }

    public function deactiveRole($id)
    {
        return $this->repo->deactiveRole($id);
    }

}