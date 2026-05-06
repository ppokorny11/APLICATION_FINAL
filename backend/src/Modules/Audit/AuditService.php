<?php
namespace App\Modules\Audit;

use App\Middleware\AuthMiddleware;

class AuditService {

    private AuditRespository $repo;
    private AuthMiddleware $midle;

    public function __construct()
    {
        $this->repo = new AuditRespository();
        $this->midle = new AuthMiddleware();
    }

    public function getAllLogs(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        return $this->repo->getAllLogs($search, $page, $limit, $sort, $dir);
    }

    public function insertLog(string $action, string $description):array
    {

        // from token,
        $userId = $this->midle->handle();
        $userEmail = $this->repo->logEmail($userId);

        $this->repo->logAudit([
                'user_id' => $userId,
                'email' => $userEmail,
                'action' => $action,
                'description' => $description

        ]);

        return [
            'user_id' => $userId,
            'email' => $userEmail,
            'action' => $action,
            'description' => $description
        ];
    }

    public function getUserDetails(int $userId): array 
    {
        $user = $this->repo->userDetails($userId);

        if (!$user) {
            throw new \Exception('User not found');
        }

        return [
            'email' => $user['email'],
            'first_name' => $user['first_name'],
            'surname' => $user['surname'],
            'full_name' => trim(($user['first_name'] ?? '') . ' ' . ($user['surname'] ?? ''))
        ];
    }

    public function getContactDetails(int $contactId): array 
    {
        $user = $this->repo->contactDetails($contactId);

        if (!$user) {
            throw new \Exception('User not found');
        }

        return [
            'email' => $user['email'],
            'first_name' => $user['first_name'],
            'surname' => $user['surname'],
            'full_name' => trim(($user['first_name'] ?? '') . ' ' . ($user['surname'] ?? ''))
        ];
    }

}