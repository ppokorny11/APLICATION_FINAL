<?php
namespace App\Modules\Service;

class ServiceController
{
    private ServiceService $service;

    public function __construct()
    {
        $this->service = new ServiceService();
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

    public function insert()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->insert($data));
    }

    public function update($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->update($id, $data));
    }

    // Delete a service order by ID
    public function delete($id)
    {
        echo json_encode($this->service->delete($id));
    }

    // additional method to get the total count of service orders
    public function getExchangerData()
    {
        echo json_encode($this->service->getExchangerData());
    }

    public function getUsers()
    {
        echo json_encode($this->service->getUsers());
    }

    // EMAILS SETTINGS
    public function updateEmailSettings($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateEmailSettings($id,$data));
    }

    // EMAIL ADDRESSES SETTINGS
    public function updateEmailAddress($id)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($this->service->updateEmailAddress($id,$data));
    }

    // GET EMAIL SETTINGS
    public function getEmailSettings($id)
    {
        echo json_encode($this->service->getEmailSettings($id));
    }

    // GET EMAIL ADDRESSES
    public function getEmailAddresses()
    {
        echo json_encode($this->service->getEmailAddresses());
    }

    // SEND NOTIFICATION EMAIL
    public function sendNotification($id)
    {
        $this->service->sendNotification($id);
        echo json_encode(['message' => 'Notification email sent successfully.']);
    }

    // IS EMAIL SEND ACTIVE
    public function isEmailSendActive()
    {
        echo json_encode($this->service->isEmailSendActive());
    }


}