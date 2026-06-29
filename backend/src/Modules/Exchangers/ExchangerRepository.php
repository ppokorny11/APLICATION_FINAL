<?php
namespace App\Modules\Exchangers;

use App\Core\Database;
use PDO;

class ExchangerRepository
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
            $allowedSort = ['id','rok','id_stanice','obec','oblast', 'oznaceni_stanice', 'ulice', 'archivni_cislo'];
            if (!in_array($sort, $allowedSort)) {
                $sort = 'id';
            }

            $dir = strtolower($dir) === 'asc' ? 'ASC' : 'DESC';
            
            $sql = "
                SELECT SQL_CALC_FOUND_ROWS *
                FROM exchanger_data_table
                WHERE 
                    rok LIKE :search OR
                    id_stanice LIKE :search OR
                    obec LIKE :search OR
                    oblast LIKE :search OR
                    oznaceni_stanice LIKE :search OR
                    ulice LIKE :search OR
                    archivni_cislo LIKE :search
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
            // 👇 klíčové pro Angular –  vrátí JSON místo 500 HTML
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    public function getById($id)
    {
        $stmt = $this->db->prepare("SELECT * FROM exchanger_data_table WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    /* ========= GET OF HEADER DETAILS ======== */
    public function getHeaderDetails($id)
    {
        $stmt = $this->db->prepare("SELECT rok, id_stanice, oznaceni_stanice, provoz, obec, oblast, ulice, cislo_popisne FROM exchanger_data_table WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    /* ========= CREATE & UPDATE ======== */

    public function createBasic($data)
    {
        $stmt = $this->db->prepare("INSERT INTO exchanger_data_table (
        rok, id_stanice, oznaceni_stanice, obec, oblast, 
        ulice, cislo_popisne, provoz, vchod_do_objektu_gps, umisteni_kps_gps, 
        technik_zakazek, spravce_oblasti, poznamka_basic) 
        VALUES (
        ?, ?, ?, ?, ?, 
        ?, ?, ?, ?, ?, 
        ?, ?, ?)");

        $stmt->execute([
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
            $data['technik_zakazek'],
            $data['spravce_oblasti'],
            $data['poznamka_basic']
        ]);
        return $this->getById($this->db->lastInsertId());
    }

    public function updateBasic($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE exchanger_data_table SET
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
                technik_zakazek = ?,
                spravce_oblasti = ?,
                poznamka_basic = ?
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
            $data['technik_zakazek'],
            $data['spravce_oblasti'],
            $data['poznamka_basic'],
            $id
        ]);
    }

    public function updateSite($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE exchanger_data_table SET
                adresa_modbus = ?,
                adresa_profibus = ?,
                typ_stanice = ?,
                prevodnik_modbus = ?,
                sim_ip = ?,
                nastaveni_ip = ?,
                signal_item = ?,
                mt_1 = ?,
                mt_2 = ?,
                mt_3 = ?,
                mt_4 = ?,
                mt_5 = ?,
                mt_6 = ?,
                mt_7 = ?,
                mt_8 = ?,
                poznamka_site = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['adresa_modbus'],
            $data['adresa_profibus'],
            $data['typ_stanice'],
            $data['prevodnik_modbus'],
            $data['sim_ip'],
            $data['nastaveni_ip'],
            $data['signal_item'],
            $data['mt_1'],
            $data['mt_2'],
            $data['mt_3'],
            $data['mt_4'],
            $data['mt_5'],
            $data['mt_6'],
            $data['mt_7'],
            $data['mt_8'],
            $data['poznamka_site'],
            $id
        ]);  
    }

    public function updateSoftware($id, $data)
    {
        $stmt = $this->db->prepare("
            UPDATE exchanger_data_table SET
                `nazev_projektu` = ?,
                `stav_vs` = ?,
                `scope_web` = ?,
                `bud_uprv` = ?,
                `retizek` = ?,
                `os` = ?,
                `datum_zprovozneni` = ?,
                `verze_sw` = ?,
                `uuid` = ?,
                `software_hotovy` = ?,
                `software_autor` = ?,
                `aplikace` = ?,
                `hmi` = ?,
                `map` = ?,
                `web` = ?,
                `vizualizace` = ?,
                `poznamka_software` = ? 
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['nazev_projektu'],
            $data['stav_vs'],
            $data['scope_web'],
            $data['bud_uprv'],
            $data['retizek'],
            $data['os'],
            $data['datum_zprovozneni'],
            $data['verze_sw'],
            $data['uuid'],
            $data['software_hotovy'],
            $data['software_autor'],
            $data['aplikace'],
            $data['hmi'],
            $data['map'],
            $data['web'],
            $data['vizualizace'],
            $data['poznamka_software'],
            $id
        ]);  
    }

    public function updateDocumentation($id, $data)
    {
        try { 
        $stmt = $this->db->prepare("
            UPDATE exchanger_data_table SET
                `archivni_cislo` = ?,
                `konto_zakazky` = ?,
                `investor` = ?,
                `datum_zahajeni` = ?,
                `schvaleni_projektove` = ?,
                `zadavatel_jmeno` = ?,
                `schvaleni_skutecne` = ?,
                `dsp_komu` = ?,
                `dsp_datum` = ?,
                `dsp_revize` = ?,
                `dsp_poznamka` = ?,
                `dsp_par` = ?,
                `dsp_revize_1` = ?,
                `dsp_revize_1_poznamka` = ?,
                `dsp_revize_2` = ?,
                `dsp_revize_2_poznamka` = ?,
                `dsp_revize_3` = ?,
                `dsp_revize_3_poznamka` = ?,	
                `dsp_revize_4` = ?,
                `dsp_revize_4_poznamka` = ?,
                `dsp_revize_5` = ?,
                `dsp_revize_5_poznamka` = ?,
                `dsps_komu` = ?,
                `dsps_datum` = ?,
                `dsps_revize` = ?,
                `dsps_poznamka` = ?,
                `dsps_par` = ?,
                `dsps_revize_1` = ?,
                `dsps_revize_1_poznamka` = ?,
                `dsps_revize_2` = ?,
                `dsps_revize_2_poznamka` = ?,
                `dsps_revize_3` = ?,
                `dsps_revize_3_poznamka` = ?,	
                `dsps_revize_4` = ?,
                `dsps_revize_4_poznamka` = ?,
                `dsps_revize_5` = ?,
                `dsps_revize_5_poznamka` = ?  
            WHERE id = ?
        ");

        return $stmt->execute([
            $data['archivni_cislo'],
            $data['konto_zakazky'],
            $data['investor'],
            $data['datum_zahajeni'],
            $data['schvaleni_projektove'],
            $data['zadavatel_jmeno'],
            $data['schvaleni_skutecne'],
            $data['dsp_komu'],
            $data['dsp_datum'],
            $data['dsp_revize'],
            $data['dsp_poznamka'],
            $data['dsp_par'],
            $data['dsp_revize_1'],
            $data['dsp_revize_1_poznamka'],
            $data['dsp_revize_2'],
            $data['dsp_revize_2_poznamka'],
            $data['dsp_revize_3'],
            $data['dsp_revize_3_poznamka'],
            $data['dsp_revize_4'],
            $data['dsp_revize_4_poznamka'],
            $data['dsp_revize_5'],
            $data['dsp_revize_5_poznamka'],
            $data['dsps_komu'],
            $data['dsps_datum'],
            $data['dsps_revize'],
            $data['dsps_poznamka'],
            $data['dsps_par'],
            $data['dsps_revize_1'],
            $data['dsps_revize_1_poznamka'],
            $data['dsps_revize_2'],
            $data['dsps_revize_2_poznamka'],
            $data['dsps_revize_3'],
            $data['dsps_revize_3_poznamka'],
            $data['dsps_revize_4'],
            $data['dsps_revize_4_poznamka'],
            $data['dsps_revize_5'],
            $data['dsps_revize_5_poznamka'],
            $id
        ]);
        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }  
    }

    public function delete($id)
    {
        $stmt = $this->db->prepare("DELETE FROM exchanger_data_table WHERE id = ?");
        return $stmt->execute([$id]);   
    }

    // DUPLICATE STATION FROM OLD STATION
    public function createDuplicateBasic($data)
    {
        $stmt = $this->db->prepare("INSERT INTO exchanger_data_table (
        rok, id_stanice, oznaceni_stanice, obec, oblast, 
        ulice, cislo_popisne, provoz, vchod_do_objektu_gps, umisteni_kps_gps, 
        poznamka_basic) 
        VALUES (
        ?, ?, ?, ?, ?, 
        ?, ?, ?, ?, ?, 
        ?)");

        $stmt->execute([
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
            $data['poznamka_basic']
        ]);
        return $this->getById($this->db->lastInsertId());
    }

    public function updateDuplicateSite($id, $oldId)
    {
        /*
        |--------------------------------------------------------------------------
        | 1. Existují už SITE data pro novou stanici?
        |--------------------------------------------------------------------------
        */
         
        $check = $this->db->prepare("
            SELECT COUNT(*)
            FROM exchanger_data_table
            WHERE station_id = ?
        ");

        $check->execute([$id]);

        $exists = $check->fetchColumn();
        

        /*
        |--------------------------------------------------------------------------
        | 2. Pokud ne → zkopíruj stará data
        |--------------------------------------------------------------------------
        */
        
        if (!$exists) {

            $copy = $this->db->prepare("
                INSERT INTO exchanger_data_table (
                    id,
                    adresa_modbus,
                    adresa_profibus,
                    sitovy_prvek,
                    stav_vs,
                    sim_ip,
                    nastaveni_ip,
                    scope_web,
                    signal_item

                SELECT
                    adresa_modbus,
                    adresa_profibus,
                    sitovy_prvek,
                    stav_vs,
                    sim_ip,
                    nastaveni_ip,
                    scope_web,
                    signal_item

                FROM station_old_table

                WHERE id = ?
            ");

            $copy->execute([
                $id,
                $oldId
            ]);
        }
    }

    public function updateDuplicateSoftware($id, $oldId)
    {
        $copy = $this->db->prepare("
            INSERT INTO exchanger_data_table
                id,
                nazev_projektu,
                bud_uprv,
                retizek,
                os,
                verze_sw
            
            SELECT
                nazev_projektu,
                bud_uprv,
                retizek,
                os,
                verze_sw

                FROM station_old_table

                WHERE id = ?
            
        ");

        $copy->execute([
            $id,
            $oldId
        ]);
    }

    // toggle active / deactive exchangers
    public function updateActive($id, $is_active)
    {
        $stmt = $this->db->prepare("
            UPDATE exchanger_data_table
            SET is_active = ?
            WHERE id = ?
        ");

        return $stmt->execute([
            $is_active,
            $id
        ]);
    }

    // SELECTION OF USERS FOR EXCHANGER STATION
    public function getUsers() {
        $stmt = $this->db->prepare("SELECT * FROM users");
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}