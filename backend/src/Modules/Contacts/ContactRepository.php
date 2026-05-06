<?php
namespace App\Modules\Contacts;

use App\Core\Database;
use PDO;

class ContactRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        try {
            $offset = ($page - 1) * $limit;


            // whitelist proti SQL injection
            $allowedSort = ['id','email','first_name','surname','city', 'mob_phone', 'phone', 'street', 'zip_code'];
            if (!in_array($sort, $allowedSort)) {
                $sort = 'id';
            }

            $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';

            $sql = "
                SELECT SQL_CALC_FOUND_ROWS *
                FROM contacts
                WHERE 
                    email LIKE :search OR
                    first_name LIKE :search OR
                    surname LIKE :search OR
                    mob_phone LIKE :search OR
                    phone LIKE :search OR
                    street LIKE :search OR
                    city LIKE :search OR
                    zip_code LIKE :search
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

            $contacts = $stmt->fetchAll(\PDO::FETCH_ASSOC);

            // total count
            $totalStmt = $this->db->query("SELECT FOUND_ROWS()");
            if (!$totalStmt) {
                throw new \Exception('FOUND_ROWS failed: ' . implode(' | ', $this->db->errorInfo()));
            }

            $total = $totalStmt->fetchColumn();

            return [
                'data' => $contacts,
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

    private function getPermissions(int $userId): array
    {
        $stmt = $this->db->prepare("
            SELECT DISTINCT p.name
            FROM user_roles ur
            JOIN roles r ON r.id = ur.role_id
            JOIN role_permissions rp ON rp.role_id = r.id
            JOIN permissions p ON p.id = rp.permission_id
            WHERE ur.user_id = ?
        ");

        $stmt->execute([$userId]);

        return array_column($stmt->fetchAll(\PDO::FETCH_ASSOC), 'name');
    }

    public function find(int $id): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM contacts WHERE id = ?");
        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO contacts 
            (first_name, surname, email, mob_phone, phone, comp_name, ico, dic, street, city, zip_code)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $data['first_name'],
            $data['surname'],
            $data['email'],
            $data['mob_phone'],
            $data['phone'],
            $data['comp_name'],
            $data['ico'],
            $data['dic'],
            $data['street'],
            $data['city'],
            $data['zip_code']
        ]);

        return (int)$this->db->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare("
            UPDATE contacts SET
                first_name = ?,
                surname = ?,
                email = ?,
                mob_phone = ?,
                phone = ?,
                comp_name = ?,
                ico = ?,
                dic = ?,
                street = ?,
                city = ?,
                zip_code = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['first_name'],
            $data['surname'],
            $data['email'],
            $data['mob_phone'],
            $data['phone'],
            $data['comp_name'],
            $data['ico'],
            $data['dic'],
            $data['street'],
            $data['city'],
            $data['zip_code'],
            $id
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM contacts WHERE id = ?");
        return $stmt->execute([$id]);
    }
}