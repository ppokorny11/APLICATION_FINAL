<?php
namespace App\Modules\Contacts;

use App\Core\Request;
use App\Core\Response;

class ContactController
{
    
    private ContactService $service;

    public function __construct() 
    {
        $this->service = new ContactService();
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
        echo json_encode($this->service->detail((int)$id));
    }

    public function store()
    {
        $data = Request::json();
        echo json_encode($this->service->create($data));
    }

    public function update($id)
    {
        $data = Request::json();
        echo json_encode($this->service->update((int)$id, $data));
    }

    public function delete($id)
    {
        echo json_encode($this->service->delete((int)$id));
    }
}