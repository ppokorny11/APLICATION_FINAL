import { Injectable } from '@angular/core';

import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

import { TDocumentDefinitions } from 'pdfmake/interfaces';

import { ExportColumn } from '../interfaces/export-column.interface';
import { ExportOptions } from '../interfaces/export-options.interface';

(pdfMake as any).addVirtualFileSystem(pdfFonts);

@Injectable({
    providedIn: 'root'
})
export class PdfExportService {

    constructor() { }

    export(
        data: any[],
        columns: ExportColumn[],
        options: ExportOptions
    ): void {

        const body: any[] = [];

        /*
        |--------------------------------------------------------------------------
        | Hlavička tabulky
        |--------------------------------------------------------------------------
        */

        body.push(
            columns.map(col => ({
                text: col.title,
                style: 'tableHeader'
            }))
        );

        /*
        |--------------------------------------------------------------------------
        | Data
        |--------------------------------------------------------------------------
        */

        data.forEach(row => {

            body.push(

                columns.map(column => {

                    let value = row[column.key];

                    if (column.formatter) {

                        value = column.formatter(value, row);

                    }

                    switch (column.type) {

                        case 'boolean':

                            return value ? 'Ano' : 'Ne';

                        case 'date':

                            return value
                                ? new Date(value).toLocaleDateString('cs-CZ')
                                : '';

                        case 'datetime':

                            return value
                                ? new Date(value).toLocaleString('cs-CZ')
                                : '';

                        default:

                            return value ?? '';

                    }

                })

            );

        });

        const document: TDocumentDefinitions = {

            pageOrientation:
                options.orientation ?? 'landscape',

            info: {

                title: options.title,

                author: options.author,

                subject: options.title

            },

            content: [

                {

                    text: options.title ?? '',

                    style: 'title'

                },

                {

                    text:
                        `Datum exportu: ${new Date().toLocaleString('cs-CZ')}`,

                    margin: [0, 0, 0, 15]

                },

                {

                    table: {

                        headerRows: 1,

                        body

                    },

                    layout: 'lightHorizontalLines'

                }

            ],

            styles: {

                title: {

                    fontSize: 18,

                    bold: true,

                    margin: [0, 0, 0, 10]

                },

                tableHeader: {

                    bold: true,

                    color: 'white',

                    fillColor: '#2F6FA3',

                    fontSize: 11

                }

            },

            footer: function (currentPage, pageCount) {

                return {

                    margin: [30, 10],

                    columns: [

                        {

                            text:
                                `Počet záznamů: ${data.length}`,

                            alignment: 'left'

                        },

                        {

                            text:
                                `Strana ${currentPage} / ${pageCount}`,

                            alignment: 'right'

                        }

                    ]

                };

            }

        };

        pdfMake.createPdf(document).download(
            `${options.filename}.pdf`
        );

    }

}