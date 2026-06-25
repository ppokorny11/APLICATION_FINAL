<?php
namespace App\Modules\Settings;

use App\Core\Database;
use App\Core\Response;
use PDO;

class SettingRepository {

    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    /* ROLES TABLE */
    /* ----------- */

    // Insert
    public function insertRoles($data)
    {
        try {
        $data = json_decode(file_get_contents('php://input'), true);     
        $stmt = $this->db->prepare("INSERT INTO roles (`role_id`, `name`, `cz`, `en`, `description`)
        VALUES (?, ?, ?, ?, ?)");

        $stmt->execute([ 
            $data['role_id'],
            $data['name'],
            $data['cz'],
            $data['en'],
            $data['description']         
        ]);

        return $this->db->lastInsertId();
        } catch (\Throwable $e) {

            return Response::json([
                'error' => true,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    // Update
    public function updateRoles($id, $data)
    {
        try { 
            $stmt = $this->db->prepare("UPDATE `roles` SET `role_id` = ?, `name` = ?, `cz` = ?, `en` = ?, `description` = ? WHERE id = ? ");

            return $stmt->execute([
                $data['role_id'],
                $data['name'],
                $data['cz'],
                $data['en'],
                $data['description'],  
                $id
            ]);
        } catch (\Throwable $e) {

            return Response::json([
                'error' => true,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    // getAll
    public function getAllRoles()
    {
        $sql = "SELECT * FROM roles ORDER BY role_id ASC";
        $stmt = $this->db->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }


    // get by ID
    public function getRoleById(int $id)
    {
        $stmt = $this->db->prepare("SELECT * FROM roles WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }

    // delete
    public function deleteRole(int $id) 
    {
        $stmt = $this->db->prepare("DELETE FROM roles WHERE id = ?");
        return $stmt->execute([$id]);
    }

    // active permission
    public function activeRole(int $id)
    {
        $stmt = $this->db->prepare("UPDATE roles SET is_active = 1 WHERE id = ?");
        return $stmt->execute([
            $id
        ]);
    }

    // deactive permission
    public function deactiveRole(int $id)
    {
        $stmt = $this->db->prepare("UPDATE roles SET is_active = 0 WHERE id = ?");
        return $stmt->execute([
            $id
        ]);
    }

}