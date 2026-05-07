<?php
namespace App\Services\Exports\Excel\StationOld;

class StationExportServices
{
    private StationExportRepository $repo;

    public function __construct()
    {
        $this->repo = new StationExportRepository();
    }

    public function getAllStations(): array
    {
        return $this->repo->getAllStations();
    }
}