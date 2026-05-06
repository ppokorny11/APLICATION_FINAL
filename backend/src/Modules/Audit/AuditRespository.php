<?php
namespace App\Modules\Audit;

use App\Core\Database;
use App\Middleware\AuthMiddleware;
use PDO;

class AuditRespository
{
    private PDO $db;
    private AuthMiddleware $midle;

    public function __construct()
    {
        $this->db = Database::get();
    }

    // SELECT USER EMAIL
    public function logEmail(int $userId): ?string
    {
        $stmt = $this->db->prepare("
            SELECT email 
            FROM users 
            WHERE id = ?
        ");

        $stmt->execute([$userId]);

        $data = $stmt->fetch(\PDO::FETCH_ASSOC);

        return $data['email'] ?? null;
    }

    // INSERT LOGS
    public function logAudit(array $data)
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $agent = $_SERVER['HTTP_USER_AGENT'] ?? null;

        $stmt = $this->db->prepare("
            INSERT INTO auth_logs (user_id, email, action, description, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?)
        ");

        $description = $data['description'];

        if (is_array($description)) {
            $description = json_encode($description, JSON_UNESCAPED_UNICODE);
        }

        $stmt->execute([
            $data['user_id'],
            $data['email'],
            $data['action'],
            $description,
            $ip,
            $agent
        ]);

        return;
    }

    // SELECT ALL LOGS ACTIVITY
    public function getAllLogs() {
        $stmt = $this->db->prepare("SELECT * FROM auth_logs");
        $stmt->execute();

        return $stmt->fetch(PDO::FETCH_ASSOC);

    }

    // SELECT USER DETAILS FOR DESCRIPTION
    public function userDetails(int $userId): array 
    {
        $stmt = $this->db->prepare("
            SELECT email, first_name, surname 
            FROM users 
            WHERE id = ?
        ");

        $stmt->execute([$userId]);

        $data = $stmt->fetch(\PDO::FETCH_ASSOC);

        return $data ?: [];
    }

    // SELECT CONTACT DETAILS FOR DESCRIPTION
    public function contactDetails(int $contactId): array 
    {
        $stmt = $this->db->prepare("
            SELECT email, first_name, surname 
            FROM contacts
            WHERE id = ?
        ");

        $stmt->execute([$contactId]);

        $data = $stmt->fetch(\PDO::FETCH_ASSOC);

        return $data ?: [];
    }
}

