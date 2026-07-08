<?php
namespace App\Modules\Service;

use App\Core\Database;
use App\Core\Response;
use PDO;

class ServiceRepository {

    private $db;

    public function __construct() {
        $this->db = Database::get();
    }

    // SELECTION OF SERVICES
    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {

        try {
      
            $offset = ($page - 1) * $limit;


            // whitelist proti SQL injection
            $allowedSort = ['id','user_id','service_type','priority','status'];
            if (!in_array($sort, $allowedSort)) {
                $sort = 'so.id';
            }

            $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';
            
            $sql = "
                SELECT SQL_CALC_FOUND_ROWS so.*, u.first_name, u.surname, u.email
                FROM service_orders so
                LEFT JOIN users u
                ON u.id = so.user_id
                WHERE 
                    so.user_id LIKE :search OR
                    so.station_id LIKE :search OR
                    so.service_type LIKE :search OR
                    so.priority LIKE :search OR
                    so.status LIKE :search OR
                    so.subject LIKE :search OR
                    so.description LIKE :search OR
                    so.planned_date LIKE :search OR
                    u.first_name LIKE :search OR
                    u.surname LIKE :search OR
                    u.email LIKE :search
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

            $services = $stmt->fetchAll(\PDO::FETCH_ASSOC);

            // total count
            $totalStmt = $this->db->query("SELECT FOUND_ROWS()");
            if (!$totalStmt) {
                throw new \Exception('FOUND_ROWS failed: ' . implode(' | ', $this->db->errorInfo()));
            }

            $total = $totalStmt->fetchColumn();

            return [
                'data' => $services,
                'total' => (int)$total,
                'page' => $page,
                'limit' => $limit
            ];

        } catch (\Throwable $e) {
            // 👇 klíčové pro Angular –  vrátí JSON místo 500 HTML
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    // SELECTION OF SERVICE BY ID
    public function getById($id)
    {
        $stmt = $this->db->prepare("SELECT * FROM service_orders WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // INSERT SERVICE
    public function insert($data)
    {
        $stmt = $this->db->prepare("INSERT INTO service_orders (
        `station_id`, `user_id`, `service_type`, `priority`, `status`, `subject`, 
        `description`, `planned_date`, `start_date`, `created_by`) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        
        return $stmt->execute([
            $data['station_id'],
            $data['user_id'],
            $data['service_type'],
            $data['priority'],
            $data['status'],
            $data['subject'],
            $data['description'],
            $data['planned_date'],
            date('Y-m-d H:i:s'),
            $data['created_by']
        ]);
    }

    // UPDATE SERVICE
    public function update($id, $data)
    {
        $stmt = $this->db->prepare("UPDATE service_orders SET 
            `station_id` = ?, 
            `user_id` = ?, 
            `service_type` = ?, 
            `priority` = ?, 
            `status` = ?, 
            `subject` = ?, 
            `description` = ?, 
            `planned_date` = ?,  
            `end_date` = ?, 
            `realization_date` = ?,
            `result` = ? 
            WHERE id = ?");
        
        return $stmt->execute([
            $data['station_id'],
            $data['user_id'],
            $data['service_type'],
            $data['priority'],
            $data['status'],
            $data['subject'],
            $data['description'],
            $data['planned_date'],
            $data['end_date'],
            $data['realization_date'],
            $data['result'],
            $id
        ]);
    }

    public function delete($id)
    {
        $stmt = $this->db->prepare("DELETE FROM service_orders WHERE id = ?");
        return $stmt->execute([$id]);
    }

    // DATA FOR SELECT OPTIONS
    public function getExchangerData()
    {
        $stmt = $this->db->query("SELECT * FROM exchanger_data_table ORDER BY id_stanice ASC");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getUsers() 
    {
        $stmt = $this->db->query("SELECT * FROM users WHERE role_id = 6 || role_id = 2 ORDER BY surname ASC");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // EMAIL SENDING SETTINGS
    public function updateEmailSettings($id, $data)
    {
        $stmt = $this->db->prepare("UPDATE service_email_set SET 
            `send_email` = ?, 
            `send_technician` = ? 
            WHERE id = ?");
        
        return $stmt->execute([
            $data['send_email'],
            $data['send_technician'],
            $id
        ]);
    }
    
    // EMAILS ADDRESS SETTINGS
    public function updateEmailAddresses($id, $data)
    {
        $stmt = $this->db->prepare("UPDATE service_emails_address SET 
            `email_address` = ?,
            `description` = ?,
            `is_active` = ?  
            WHERE id = ?");
        
        return $stmt->execute([
            $data['email_'. $id],
            $data['description_'. $id],
            $data['is_active_'. $id],
            $id
        ]);
    }

    public function getEmailSettings($id)
    {
        $stmt = $this->db->prepare("SELECT * FROM service_email_set WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getEmailAddresses()
    {
        $stmt = $this->db->query("SELECT * FROM service_emails_address");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function isEmailSendActive() 
    {
        $stmt = $this->db->query("SELECT * FROM service_email_set WHERE id = 1");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // SEND NOTIFICATION EMAIL
    public function sendNotification()
    {
       $stmt = $this->db->query("SELECT * FROM service_emails_address 
       WHERE is_active = 1 AND email_address IS NOT NULL 
       ORDER BY id ASC");
       return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // SELECTION OF SERVICE BY ID AND DEATILS FOR EMAIL NOTIFICATION
    public function getServiceDetailsForEmail(int $id): array
    {
        $stmt = $this->db->prepare("
            SELECT so.*, u.first_name AS first_name, u.surname AS surname, u.email AS email,
            edt.id_stanice AS station_id, edt.oznaceni_stanice AS oznaceni_stanice, edt.obec AS obec, 
            edt.ulice AS ulice, edt.cislo_popisne AS psc, edt.oblast AS oblast
            FROM service_orders so
            LEFT JOIN users u ON u.id = so.user_id
            LEFT JOIN exchanger_data_table edt ON edt.id_stanice = so.station_id
            WHERE so.id = ?
        ");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
}