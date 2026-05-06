<?php
namespace App\Modules\Audit;

class AuditController {

    private AuditService $service;

    public function __construct()
    {
        $this->service = new AuditService;
    }

    // API - GET All logs
    public function getLogs() {
        $data = $this->service->getAll();

        echo json_encode($data);
    }

}