<?php
namespace App\Modules\Users;

use App\Core\Database;
use PDO;

class UserRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    // all users
    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        try { 
        $offset = ($page - 1) * $limit;

        // whitelist proti SQL injection
        $allowedSort = ['email','first_name','surname','city', 'phone', 'created_at'];
        if (!in_array($sort, $allowedSort)) {
            $sort = 'created_at';
        }

        $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';

        $sql = "
            SELECT SQL_CALC_FOUND_ROWS u.*, r.role_id AS roleID,
            r.name AS role_name, r.cz AS role_cz, r.en AS role_en
            FROM users AS u JOIN roles as r
            ON r.id = u.role_id 
            WHERE 
                email LIKE :search OR
                first_name LIKE :search OR
                surname LIKE :search OR
                phone LIKE :search OR
                city LIKE :search
            ORDER BY $sort $dir
            LIMIT :limit OFFSET :offset
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->bindValue(':search', "%$search%");
        $stmt->bindValue(':limit', $limit, \PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, \PDO::PARAM_INT);

        $stmt->execute();

        $users = $stmt->fetchAll(\PDO::FETCH_ASSOC);

        // total count
        $total = $this->db->query("SELECT FOUND_ROWS()")->fetchColumn();

        // permissions (zachováme tvůj systém)
        foreach ($users as &$user) {
            $user['permissions'] = $this->getPermissions($user['id']);
        }

        return [
            'data' => $users,
            'total' => (int)$total,
            'page' => $page,
            'limit' => $limit
        ];
        } catch (\PDOException $e) {

            die($e->getMessage());
        }
    }

    // user permissions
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

    // user by ID
    public function getById($id)
    {
        $stmt = $this->db->prepare("
            SELECT u.*, ur.role_id
            FROM users u
            LEFT JOIN user_roles ur ON ur.user_id = u.id
            WHERE u.id = :id
            LIMIT 1
        ");

        $stmt->execute(['id' => $id]);

        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }

    // create user
    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO users (
            email, first_name, surname, phone, street, city, zip_code, 
            password_hash, role_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $data['email'],
            $data['first_name'],
            $data['surname'],
            $data['phone'],
            $data['street'],
            $data['city'],
            $data['zip_code'],
            $data['password_hash'],
            $data['role_id']
        ]);

        $user_id = $this->db->lastInsertId();
        //$this->repo->assignRole($user_id, $data['role_id']);

        return $user_id;
    }

    // insert user roles
    public function assignRole(int $userId, int $roleId): void
    {
        $stmt = $this->db->prepare("
            INSERT INTO user_roles (user_id, role_id)
            VALUES (?, ?)
        ");

        $stmt->execute([$userId, $roleId]);
    }

    // set userId and reset token when is user created
    public function storeResetToken(int $userId, string $tokenHash): void
    {
        $stmt = $this->db->prepare("
            INSERT INTO password_resets (user_id, token_hash, expires_at)
            VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 1 HOUR))
        ");

        $stmt->execute([$userId, $tokenHash]);
    }

    // update user data
    public function update($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE users SET 
            email = ?, first_name = ?, surname = ?, phone = ?, street = ?, 
            city = ?, zip_code = ?
            WHERE id = ?
        ");

        $stmt->execute([
            $data['email'],
            $data['first_name'],
            $data['surname'],
            $data['phone'],
            $data['street'],
            $data['city'],
            $data['zip_code'],
            $id
        ]);
    }

    // delete user
    public function delete($id)
    {
        $stmt = $this->db->prepare("DELETE FROM users WHERE id = ?");
        $stmt->execute([$id]);
    }

    // set if user is active or deactive
    public function userDeactivate(int $id): void
    {
        $stmt = $this->db->prepare("
            UPDATE users
            SET is_active = 0
            WHERE id = ?
        ");

        $stmt->execute([$id]);
    }

    public function userActivate(int $id): void
    {
        $stmt = $this->db->prepare("
            UPDATE users
            SET is_active = 1
            WHERE id = ?
        ");

        $stmt->execute([$id]);
    }

    // Controls email exists
    public function findByEmail(string $email): int 
    {
        $stmt = $this->db->prepare("SELECT COUNT(id) FROM users WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);

        return (int)$stmt->fetchColumn();
    }

    // Reset password
    public function resetPassword(int $userId, string $passwordHash): void {
        $stmt = $this->db->prepare("
            UPDATE users SET password_hash = ?, updated_at = NOW()
            WHERE id = ?
        ");
        $stmt->execute([$passwordHash, $userId]);
    }
}