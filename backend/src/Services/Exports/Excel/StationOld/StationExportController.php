<?php
namespace App\Services\Exports\Excel\StationOld;

class StationExportController
{
    private StationExportServices $service;

    public function __construct()
    {
        $this->service = new StationExportServices();
    }

    public function exportExcel() 
    {

        return $this->service->exportExcel();
    }
}