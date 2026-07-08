import { ExportColumn } from '../../export/interfaces/export-column.interface';
import { ExportOptions } from '../../export/interfaces/export-options.interface';

export interface ServiceExportConfig {

    columns: ExportColumn[];

    options: ExportOptions;

}

import { SERVICE_MODULES } from '../../../constants/service.modul';

export function getServiceExportConfig(

    serviceTypeLabels: any,
    priorityLabels: any,
    statusLabels: any

): ServiceExportConfig {

    const SERVICE = SERVICE_MODULES;

    return {

        columns: [

            {
                key: 'station_id',
                title: SERVICE.FORM.STATION_ID,
                width: 18
            },

            {
                key: 'service_type',
                title: SERVICE.FORM.SERVICE_TYPE,
                formatter: value => serviceTypeLabels[value]
            },

            {
                key: 'surname',
                title: SERVICE.FORM.TECHNICIAN,
                formatter: (_, row) =>
                    `${row.surname} ${row.first_name}`
            },

            {
                key: 'priority',
                title: SERVICE.FORM.PRIORITY,
                formatter: value => priorityLabels[value]
            },

            {
                key: 'status',
                title: SERVICE.FORM.STATUE,
                formatter: value => statusLabels[value]
            },

            {
                key: 'subject',
                title: SERVICE.FORM.SUBJECT,
                width: 40
            },

            {
                key: 'start_date',
                title: SERVICE.FORM.START_DATE,
                type: 'date'
            },

            {
                key: 'realization_date',
                title: SERVICE.FORM.REALIZATION_DATE,
                type: 'date'
            }

        ],

        options: {

            filename: 'Servisni_zasahy',

            sheetName: 'Servisní zásahy',

            title: 'Seznam servisních zásahů',

            author: 'TERMONTA',

            company: 'TERMONTA PRAHA'

        }

    };

}