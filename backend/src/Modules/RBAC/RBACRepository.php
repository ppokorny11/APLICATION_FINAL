<?php

namespace App\Modules\RBAC;

use App\Core\Database;
use PDO;

class RBACRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    public function getRoles(): array
    {
        return $this->db->query("SELECT * FROM roles")->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getRole(int $id): array
    {
        $stmt = $this->db->prepare("SELECT * FROM roles WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getPermissions(): array
    {
        return $this->db->query("SELECT * FROM permissions")->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getRolePermissions(int $roleId): array
    {
        $stmt = $this->db->prepare("
            SELECT permission_id
            FROM role_permissions
            WHERE role_id = ?
        ");

        $stmt->execute([$roleId]);

        return array_column($stmt->fetchAll(PDO::FETCH_ASSOC), 'permission_id');
    }

    public function clearPermissions(int $roleId): void
    {
        $stmt = $this->db->prepare("DELETE FROM role_permissions WHERE role_id = ?");
        $stmt->execute([$roleId]);
    }

    public function assignPermission(int $roleId, int $permId): void
    {
        $stmt = $this->db->prepare("
            INSERT INTO role_permissions (role_id, permission_id)
            VALUES (?, ?)
        ");

        $stmt->execute([$roleId, $permId]);
    }

    public function getUserPermissions(int $userId): array
    {
        $stmt = $this->db->prepare("
            SELECT DISTINCT p.name
            FROM user_roles ur
            JOIN roles r ON r.id = ur.role_id
            LEFT JOIN role_permissions rp ON rp.role_id = r.id
            LEFT JOIN permissions p ON p.id = rp.permission_id
            WHERE ur.user_id = ?
        ");

        $stmt->execute([$userId]);

        $permissions = array_filter(
            array_column($stmt->fetchAll(PDO::FETCH_ASSOC), 'name')
        );

        // 🔥 pokud má user roli superadmin → dej mu ALL
        $roleStmt = $this->db->prepare("
            SELECT r.name
            FROM user_roles ur
            JOIN roles r ON r.id = ur.role_id
            WHERE ur.user_id = ?
        ");
        $roleStmt->execute([$userId]);

        $roles = array_column($roleStmt->fetchAll(PDO::FETCH_ASSOC), 'name');

        if (in_array('superadmin', $roles)) {
            return ['*']; // nebo ['superadmin']
        }

        return array_values($permissions);
    }
}