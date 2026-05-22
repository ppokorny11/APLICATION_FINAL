<?php
namespace App\Modules\Settings;

use App\Core\Response;

class SettingController {

    private SettingService $service;

    public function __construct()
    {
        $this->service = new SettingService();
    }

    // Roles
    public function getAllRoles()
    {
        $data = $this->service->getAllRoles();
        Response::json([
            'status' => 'ok',
            'data' => $data
        ]);
    }

    public function getRoleById($id)
    {
        $data = $this->service->getRoleById($id);
        return Response::json(['data' => $data]);
    }

    public function insertRoles()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->insertRoles($data));
    }

    public function updateRoles($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateRoles($id, $data));
    }

    public function deleteRole($id)
    {
        $this->service->deleteRole($id);
        echo json_encode(['success' => true]);
    }

    public function activeRole($id)
    {
        $this->service->activeRole($id);
        echo json_encode(['success' => true]);
    }

    public function deactiveRole($id)
    {
        $this->service->deactiveRole($id);
        echo json_encode(['success' => true]);
    }

}