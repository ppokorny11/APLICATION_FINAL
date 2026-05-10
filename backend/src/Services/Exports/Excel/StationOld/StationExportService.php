<?php
namespace App\Services\Exports\Excel\StationOld;

use App\Services\Exports\Excel\StationOld\ExportStationService;

class StationExportServices
{
    private StationExportRepository $repo;

    public function __construct()
    {
        $this->repo = new StationExportRepository();
    }

    public function exportExcel() 
    {
        $data = $this->repo->getAllStations();
        (new ExportStationService())->exportToExcel($data);  
    }

}