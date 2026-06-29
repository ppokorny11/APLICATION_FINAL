<?php
namespace App\Modules\Exchangers;

class ExchangerController
{
    private ExchangerService $service;

    public function __construct()
    {
        $this->service = new ExchangerService();
    }

    public function index()
    {
        $search = $_GET['search'] ?? '';
        $page   = (int)($_GET['page'] ?? 1);
        $limit  = (int)($_GET['limit'] ?? 1000);
        $sort   = $_GET['sort'] ?? 'id';
        $dir    = $_GET['dir'] ?? 'desc';

        $data = $this->service->getAll($search, $page, $limit, $sort, $dir);

        echo json_encode($data);
    }

    public function show($id)
    {
        echo json_encode($this->service->getById($id));
    }

    /* ========= GET OF HEADER DETAILS ======== */
    public function getHeaderDetails($id)
    {
        echo json_encode($this->service->getHeaderDetails($id));
    }

    /* ========= CREATE & UPDATE ======== */
    public function store()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->createBasic($data));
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

    public function updateDocumentation($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateDocumentation($id, $data));
    }

    public function delete($id)
    {
        $this->service->delete($id);
        echo json_encode(['status' => 'ok']);
    }

    public function createDuplicateBasic($data) {

        try {

            $data = json_decode(file_get_contents("php://input"), true);

            $newId = $this->service->createDuplicateBasic(
                $data
            );

            echo json_encode([
                'status' => 'ok',
                'new_id' => $newId
            ]);

        } catch (\Throwable $e) {

            echo json_encode([
                'error' => true,
                'message' => $e->getMessage()
            ], 500);
        }
        
    }

    // TOGGLE ACTIVE / DEACTIVE EXCHANGERS
    public function updateActive($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);

        echo json_encode(
            $this->service->updateActive($id, $data['is_active'])
        );
    }

    // GET USERS FOR EXCHANGER STATION
    public function getUsers() {
        try {
            echo json_encode($this->service->getUsers());
        } catch (\Throwable $e) {
            echo $e->getMessage();
        }
    }
    
}