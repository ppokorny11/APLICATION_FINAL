<?php
namespace App\Modules\Service;

use App\Services\Mail\MailService;

class ServiceService
{
    private ServiceRepository $repository;

    public function __construct()
    {
        $this->repository = new ServiceRepository();
    }

    public function getAll($search, $page, $limit, $sort, $dir)
    {
        return $this->repository->getAll($search, $page, $limit, $sort, $dir);
    }

    public function getById($id)
    {
        return $this->repository->getById($id);
    }

    public function insert($data)
    {
        return $this->repository->insert($data);
    }

    public function update($id, $data)
    {
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }

    // Additional methods for specific queries can be added here
    public function getExchangerData()
    {
        return $this->repository->getExchangerData();
    }

    public function getUsers()
    {
        return $this->repository->getUsers();
    }

    // EMAILS SETTINGS
    public function updateEmailSettings($id,$data)
    {
        return $this->repository->updateEmailSettings($id,$data);
    }

    // EMAIL ADDRESS SETTINGS
    public function updateEmailAddress($id,$data)
    {
        return $this->repository->updateEmailAddresses($id,$data);
    }

    // GET EMAIL SETTINGS
    public function getEmailSettings($id)
    {
        return $this->repository->getEmailSettings($id);
    }

    // GET EMAIL ADDRESSES
    public function getEmailAddresses()
    {
        return $this->repository->getEmailAddresses();
    }

    // SEND NOTIFICATION EMAIL
    public function sendNotification(int $id): void
    {
        $dataService = $this->repository->getServiceDetailsForEmail($id);
        $emailAddresses = $this->repository->sendNotification();
        $isEmailSendActive = $this->repository->isEmailSendActive();

        // Email send
        (new MailService())->notification(
            $emailAddresses,
            $isEmailSendActive,
            'Nová servisní objednávka',
            'service_notification',
            [
                'serviceData' => $dataService
            ]
        );
        
    }

    // IS EMAIL SEND ACTIVE
    public function isEmailSendActive()
    {
        return $this->repository->isEmailSendActive();
    }
}