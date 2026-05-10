<?php
namespace App\Services\Exports\Excel\StationOld;

use App\Core\Database;
use PDO;

class StationExportRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    public function getAllStations(): array
    {
        $sql = "
            SELECT
                rok,
                id_station,
                provoz,
                obec,
                oblast,
                oznaceni_stanice,
                ulice,
                cislo_popisne,
                sim_ip,
                konec_zaruky
            FROM station_old_table
            ORDER BY rok DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        if (!$stmt) {
            throw new \Exception('Prepare failed: ' . implode(' | ', $this->db->errorInfo()));
        }

        $data = $stmt->fetch(PDO::FETCH_ASSOC);

        return $data;
    }
}