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
    public function getAllLogsT(): array 
    {
        $stmt = $this->db->prepare(
            "SELECT *FROM auth_logs as au 
            JOIN users as u ON au.user_id = u.id
            ORDER BY au.created_at DESC"
            );
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getAllLogs(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        try {
            $offset = ($page - 1) * $limit;


            // whitelist proti SQL injection
            $allowedSort = [
                'email' => 'au.email',
                'first_name' => 'u.first_name',
                'surname' => 'u.surname',
                'action' => 'au.action', 
                'description' => 'au.description', 
                'created_at' => 'au.created_at'
                ];

            /*    
            if (!in_array($sort, $allowedSort)) {
                $sort = 'au.created_at';
            }
            */

            $sort = $allowedSort[$sort] ?? 'au.created_at';    

            $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';

            $sql = "
                SELECT SQL_CALC_FOUND_ROWS 
                au.id,
                au.email,
                au.action,
                au.description,
                au.created_at,
                u.first_name,
                u.surname
                FROM auth_logs AS au
                JOIN users AS u ON au.user_id = u.id
                WHERE 
                    au.email LIKE :search OR
                    u.first_name LIKE :search OR
                    u.surname LIKE :search OR
                    au.action LIKE :search OR
                    au.description LIKE :search OR
                    au.created_at LIKE :search
                ORDER BY $sort $dir
                LIMIT :limit OFFSET :offset
            ";

            $stmt = $this->db->prepare($sql);

            if (!$stmt) {
                throw new \Exception('Prepare failed: ' . implode(' | ', $this->db->errorInfo()));
            }

            $stmt->bindValue(':search', "%$search%");
            $stmt->bindValue(':limit', $limit, \PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset, \PDO::PARAM_INT);

            if (!$stmt->execute()) {
                throw new \Exception('Execute failed: ' . implode(' | ', $stmt->errorInfo()));
            }

            $authLogs = $stmt->fetchAll(\PDO::FETCH_ASSOC);

            // total count
            $totalStmt = $this->db->query("SELECT FOUND_ROWS()");
            if (!$totalStmt) {
                throw new \Exception('FOUND_ROWS failed: ' . implode(' | ', $this->db->errorInfo()));
            }

            $total = $totalStmt->fetchColumn();

            return [
                'data' => $authLogs,
                'total' => (int)$total,
                'page' => $page,
                'limit' => $limit
            ];

        } catch (\Throwable $e) {
            // 👇 klíčové pro Angular – vrátí JSON místo 500 HTML
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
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

