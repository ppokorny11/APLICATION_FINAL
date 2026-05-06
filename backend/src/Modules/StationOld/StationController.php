<?php
namespace App\Modules\StationOld;

class StationController
{
    private StationService $service;

    public function __construct()
    {
        $this->service = new StationService();
    }

    public function index()
    {
        $search = $_GET['search'] ?? '';
        $page   = (int)($_GET['page'] ?? 1);
        $limit  = (int)($_GET['limit'] ?? 10);
        $sort   = $_GET['sort'] ?? 'id';
        $dir    = $_GET['dir'] ?? 'desc';

        $data = $this->service->getAll($search, $page, $limit, $sort, $dir);

        echo json_encode($data);
    }

    public function show($id)
    {
        echo json_encode($this->service->getById($id));
    }

    public function store()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->create($data));
    }

    public function updateBasic($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateBasic($id, $data));
    }

    public function updateSite($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateSite($id, $data));
    }

    public function updateSoftware($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateSoftware($id, $data));
    }

    public function delete($id)
    {
        $this->service->delete($id);
        echo json_encode(['status' => 'ok']);
    }
}