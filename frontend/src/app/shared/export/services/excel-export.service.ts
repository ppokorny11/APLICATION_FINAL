import { Injectable } from '@angular/core';

import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

import { ExportColumn } from '../interfaces/export-column.interface';
import { ExportOptions } from '../interfaces/export-options.interface';

@Injectable({
    providedIn: 'root'
})
export class ExcelExportService {

    constructor() { }

    /**
     * Export dat do Excelu
     */
    async export(
        data: any[],
        columns: ExportColumn[],
        options: ExportOptions
    ): Promise<void> {

        const workbook = new ExcelJS.Workbook();

        workbook.creator = options.author ?? 'TERMONTA';
        workbook.company = options.company ?? 'TERMONTA';
        workbook.created = new Date();

        const worksheet = workbook.addWorksheet(
            options.sheetName ?? 'Data'
        );

        /*
        |--------------------------------------------------------------------------
        | Nadpis dokumentu
        |--------------------------------------------------------------------------
        */

        let currentRow = 1;

        if (options.title) {

            worksheet.mergeCells(
                currentRow,
                1,
                currentRow,
                columns.length
            );

            const titleCell = worksheet.getCell(currentRow, 1);

            titleCell.value = options.title;

            titleCell.font = {
                bold: true,
                size: 18
            };

            titleCell.alignment = {
                horizontal: 'center'
            };

            currentRow++;

        }

        /*
        |--------------------------------------------------------------------------
        | Datum exportu
        |--------------------------------------------------------------------------
        */

        worksheet.getCell(currentRow, 1).value =
            `Datum exportu: ${new Date().toLocaleString('cs-CZ')}`;

        currentRow++;

        /*
        |--------------------------------------------------------------------------
        | Prázdný řádek
        |--------------------------------------------------------------------------
        */

        currentRow++;

        /*
        |--------------------------------------------------------------------------
        | Hlavička
        |--------------------------------------------------------------------------
        */

        const headerRow = worksheet.getRow(currentRow);

        columns.forEach((column, index) => {

            const cell = headerRow.getCell(index + 1);

            cell.value = column.title;

            cell.font = {

                bold: true,

                color: {
                    argb: 'FFFFFFFF'
                }

            };

            cell.alignment = {

                vertical: 'middle',

                horizontal: 'center'

            };

            cell.fill = {

                type: 'pattern',

                pattern: 'solid',

                fgColor: {

                    argb: '2F6FA3'

                }

            };

            cell.border = {

                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }

            };

        });

        headerRow.height = 24;

        /*
        |--------------------------------------------------------------------------
        | Data
        |--------------------------------------------------------------------------
        */

        data.forEach(item => {

            const row = worksheet.addRow(

                columns.map(column => {

                    let value = item[column.key];

                    if (column.formatter) {

                        value = column.formatter(value, item);

                    }

                    switch (column.type) {

                        case 'boolean':

                            return value ? 'Ano' : 'Ne';

                        case 'date':

                            if (!value) {

                                return '';

                            }

                            return this.formatDate(value);

                        case 'datetime':

                            if (!value) {

                                return '';

                            }

                            return this.formatDateTime(value);

                        default:

                            return value;

                    }

                })

            );

            row.eachCell((cell, colNumber) => {

                cell.border = {

                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }

                };

                const column = columns[colNumber - 1];

                switch (column.align) {

                    case 'center':

                        cell.alignment = {
                            horizontal: 'center'
                        };

                        break;

                    case 'right':

                        cell.alignment = {
                            horizontal: 'right'
                        };

                        break;

                    default:

                        cell.alignment = {
                            horizontal: 'left'
                        };

                }

            });

        });

        /*
        |--------------------------------------------------------------------------
        | Šířka sloupců
        |--------------------------------------------------------------------------
        */

        columns.forEach((column, index) => {

            worksheet.getColumn(index + 1).width =
                column.width ?? this.calculateWidth(data, column);

        });

        /*
        |--------------------------------------------------------------------------
        | Filtry
        |--------------------------------------------------------------------------
        */

        worksheet.autoFilter = {

            from: {

                row: currentRow,

                column: 1

            },

            to: {

                row: currentRow,

                column: columns.length

            }

        };

        /*
        |--------------------------------------------------------------------------
        | Freeze Header
        |--------------------------------------------------------------------------
        */

        worksheet.views = [

            {

                state: 'frozen',

                ySplit: currentRow

            }

        ];

        /*
        |--------------------------------------------------------------------------
        | Export
        |--------------------------------------------------------------------------
        */

        const buffer = await workbook.xlsx.writeBuffer();

        saveAs(

            new Blob(

                [buffer],

                {

                    type:
                        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

                }

            ),

            `${options.filename}.xlsx`

        );

    }

    /**
     * Formátování data
     */
    private formatDate(value: any): string {

        const date = new Date(value);

        return date.toLocaleDateString('cs-CZ');

    }

    /**
     * Formátování data + času
     */
    private formatDateTime(value: any): string {

        const date = new Date(value);

        return date.toLocaleString('cs-CZ');

    }

    /**
     * Automatická šířka sloupce
     */
    private calculateWidth(
        data: any[],
        column: ExportColumn
    ): number {

        let max = column.title.length;

        data.forEach(row => {

            const value = row[column.key];

            if (value !== null && value !== undefined) {

                max = Math.max(
                    max,
                    String(value).length
                );

            }

        });

        return Math.min(max + 4, 50);

    }

}