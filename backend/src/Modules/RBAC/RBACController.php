<?php

namespace App\Modules\RBAC;

class RBACController
{
    private RBACService $service;

    public function __construct()
    {
        $this->service = new RBACService();
    }

    // 🔹 seznam rolí
    public function index(): void
    {
        echo json_encode($this->service->getRoles());
    }

    // 🔹 detail role + její permissions
    public function show($id): void
    {
        echo json_encode($this->service->getRoleWithPermissions((int)$id));
    }

    // 🔹 seznam všech permissions
    public function permissions(): void
    {
        echo json_encode($this->service->getAllPermissions());
    }

    // 🔹 update permissions role
    public function updatePermissions($id): void
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['permissions'])) {
            echo json_encode(['error' => 'Permissions missing']);
            return;
        }

        $this->service->updateRolePermissions((int)$id, $data['permissions']);

        echo json_encode(['success' => true]);
    }
}