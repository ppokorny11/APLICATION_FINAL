<?php

namespace App\Modules\RBAC;

class RBACService
{
    private RBACRepository $repo;

    public function __construct()
    {
        $this->repo = new RBACRepository();
    }

    public function getRoles(): array
    {
        return $this->repo->getRoles();
    }

    public function getRoleWithPermissions(int $id): array
    {
        return [
            'role' => $this->repo->getRole($id),
            'permissions' => $this->repo->getRolePermissions($id)
        ];
    }

    public function getAllPermissions(): array
    {
        return $this->repo->getPermissions();
    }

    public function updateRolePermissions(int $roleId, array $permissions): void
    {
        $this->repo->clearPermissions($roleId);

        foreach ($permissions as $permId) {
            $this->repo->assignPermission($roleId, $permId);
        }
    }

    public function getUserPermissions(int $userId): array
    {
        return $this->repo->getUserPermissions($userId);
    }
}