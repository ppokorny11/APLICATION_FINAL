<?php
namespace App\Services\Exports\Excel\StationOld;

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

class ExportStationService
{
    private StationExportController $controller;

    public function __construct()
    {
        $this->controller = new StationExportController();
    }

    public function exportToExcel(array $data): void
    {

        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();

        // Set header row
        $headers = [
            'Rok', 
            'ID', 
            'Obec', 
            'Oblast', 
            'Provoz', 
            'Oznaceni Stanice', 
            'Ulice', 
            'Cislo Popisne', 
            'Sim IP', 
            'Konec Zaruky'
        ];

        // HEARDER
        $col = 'A';

        foreach ($headers as $header) {
            $sheet->setCellValue($col . '1', $header);
            $col++;
        }


        // DATA
        $row = 2; // Start from the second row after header
        foreach ($data as $station) {
            $col = 'A';
            foreach ($headers as $key) {
                $sheet->setCellValue($col . $row, $station[$key]);
                $col++;
            }
            $row++;
        }
        
        // Autosize columns
        foreach (range('A', $col) as $columnID) {
            $sheet->getColumnDimension($columnID)->setAutoSize(true);
        }

        header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        header('Content-Disposition: attachment;filename="stanice.xlsx"');
        header('Cache-Control: max-age=0');

        $writer = new Xlsx($spreadsheet);
        $writer->save('php://output');

        exit;
    }
}