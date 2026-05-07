<?php
namespace App\Services\Exports\Excel\StationOld;

class StationExportController
{
    private StationExportServices $service;
    private ExportStationService $exportService;

    public function __construct()
    {
        $this->service = new StationExportServices();
        $this->exportService = new ExportStationService();
    }

    public function getAllStations(): void
    {
        $data = $this->service->getAllStations();
        $this->exportService->exportToExcel($data);
    }
}