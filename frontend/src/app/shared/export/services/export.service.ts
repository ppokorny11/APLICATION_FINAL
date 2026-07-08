import { Injectable, inject } from '@angular/core';

import { ExcelExportService } from './excel-export.service';
import { PdfExportService } from './pdf-export.service';

import { ExportColumn } from '../interfaces/export-column.interface';
import { ExportOptions } from '../interfaces/export-options.interface';

@Injectable({
    providedIn: 'root'
})
export class ExportService {

    private excel = inject(ExcelExportService);

    private pdf = inject(PdfExportService);

    constructor() {}

    /**
     * Export do Excelu
     */
    exportExcel(
        data: any[],
        columns: ExportColumn[],
        options: ExportOptions
    ): Promise<void> {

        return this.excel.export(
            data,
            columns,
            options
        );

    }

    /**
     * Export do PDF
     */
    exportPdf(
        data: any[],
        columns: ExportColumn[],
        options: ExportOptions
    ): void {

        this.pdf.export(
            data,
            columns,
            options
        );

    }

}