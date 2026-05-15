<?php
namespace App\Modules\Contacts;

use App\Modules\Audit\AuditService;

class ContactService
{
    
    private AuditService $logs;
    private ContactRepository $repo;

    public function __construct() {
        $this->repo = new ContactRepository();
        $this->logs = new AuditService();
    }

    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        return $this->repo->getAll($search, $page, $limit, $sort, $dir);
    }

    public function detail(int $id): array
    {
        $contact = $this->repo->find($id);

        if (!$contact) {
            throw new \Exception('Contact not found');
        }

        return ['data' => $contact];
    }

    public function create(array $data): array
    {
        $id = $this->repo->create($data);
        //$this->logs->insertLog('contact_created', 'Created contact: '.$data['email'].' '.$data['first_name'].' '.$data['surname'].'');

        return [
            'status' => 'ok',
            'data' => ['id' => $id]
        ];
    }

    public function update(int $id, array $data): array
    {
        $this->repo->update($id, $data);
        //$this->logs->insertLog('contact_updated', 'Updated contact: '.$data['email'].' '.$data['first_name'].' '.$data['surname'].'');

        return [
            'status' => 'ok',
            'data' => ['message' => 'Updated']
        ];
    }

    public function delete(int $id): array
    {
        $logsData = $this->logs->getContactDetails($id);
        //$this->logs->insertLog('contact_deleted', 'Deleted contact: '.$logsData['email'].' '.$logsData['first_name'].' '.$logsData['surname'].'');
        $this->repo->delete($id);

        return [
            'status' => 'ok',
            'data' => ['message' => 'Deleted']
        ];
    }
}