<?php
namespace App\Modules\Audit;

class AuditController {

    private AuditService $service;

    public function __construct()
    {
        $this->service = new AuditService;
    }

    // API - GET All logs
    public function getAllLogs()
    {
        $search = $_GET['search'] ?? '';
        $page   = (int)($_GET['page'] ?? 1);
        $limit  = (int)($_GET['limit'] ?? 10);
        $sort   = $_GET['sort'] ?? 'id';
        $dir    = $_GET['dir'] ?? 'desc';

        $data = $this->service->getAllLogs($search, $page, $limit, $sort, $dir);

        echo json_encode($data);
    }

}