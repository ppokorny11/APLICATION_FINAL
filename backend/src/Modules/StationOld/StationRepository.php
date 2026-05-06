<?php
namespace App\Modules\StationOld;

use App\Core\Database;
use PDO;

class StationRepository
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
            $allowedSort = ['id','rok','id_stanice','obec','oblast', 'oznaceni_stanice', 'ulice'];
            if (!in_array($sort, $allowedSort)) {
                $sort = 'id';
            }

            $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';

            $sql = "
                SELECT SQL_CALC_FOUND_ROWS *
                FROM station_old_table
                WHERE 
                    rok LIKE :search OR
                    id_stanice LIKE :search OR
                    obec LIKE :search OR
                    oblast LIKE :search OR
                    oznaceni_stanice LIKE :search OR
                    ulice LIKE :search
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

    public function getById($id)
    {
        $stmt = $this->db->prepare("SELECT * FROM station_old_table WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        $stmt = $this->db->prepare("INSERT INTO station_old_table (name) VALUES (?)");
        $stmt->execute([$data['name']]);
        return $this->db->lastInsertId();
    }

    public function updateBasic($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE station_old_table SET
                rok = ?,
                id_stanice = ?,
                oznaceni_stanice = ?,
                obec = ?,
                oblast = ?,
                ulice = ?,
                cislo_popisne = ?,
                provoz = ?,
                vchod_do_objektu_gps = ?,
                umisteni_kps_gps = ?,
                poznamka = ?,
                adresa_modbus = ?,
                adresa_profibus = ?,
                sitovy_prvek = ?,
                stav_vs = ?,
                sim_ip = ?,
                nastaveni_ip = ?,
                scope_web = ?,
                signal_item = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['rok'],
            $data['id_stanice'],
            $data['oznaceni_stanice'],
            $data['obec'],
            $data['oblast'],
            $data['ulice'],
            $data['cislo_popisne'],
            $data['provoz'],
            $data['vchod_do_objektu_gps'],
            $data['umisteni_kps_gps'],
            $data['poznamka'],
            $data['adresa_modbus'],
            $data['adresa_profibus'],
            $data['sitovy_prvek'],
            $data['stav_vs'],
            $data['sim_ip'],
            $data['nastaveni_ip'],
            $data['scope_web'],
            $data['signal_item'],
            $id
        ]);
    }

    public function updateSite($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE station_old_table SET
                adresa_modbus = ?,
                adresa_profibus = ?,
                sitovy_prvek = ?,
                stav_vs = ?,
                sim_ip = ?,
                nastaveni_ip = ?,
                scope_web = ?,
                signal_item = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['adresa_modbus'],
            $data['adresa_profibus'],
            $data['sitovy_prvek'],
            $data['stav_vs'],
            $data['sim_ip'],
            $data['nastaveni_ip'],
            $data['scope_web'],
            $data['signal_item'],
            $id
        ]);
    }

    public function updateSoftware($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE station_old_table SET
                nazev_projektu = ?,
                bud_uprv = ?,
                retizek = ?,
                os = ?,
                verze_sw = ?,
                poznamka_2 = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['nazev_projektu'],
            $data['bud_uprv'],
            $data['retizek'],
            $data['os'],
            $data['verze_sw'],
            $data['poznamka_2'],
            $id
        ]);
    }

    public function delete($id)
    {
        $stmt = $this->db->prepare("DELETE FROM station_old_table WHERE id = ?");
        return $stmt->execute([$id]);
    }
}