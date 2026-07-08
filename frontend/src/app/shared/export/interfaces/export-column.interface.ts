export interface ExportColumn {

    /**
     * Název vlastnosti objektu
     */
    key: string;

    /**
     * Název sloupce v exportu
     */
    title: string;

    /**
     * Šířka sloupce
     */
    width?: number;

    /**
     * Datový typ
     */
    type?:
        | 'text'
        | 'number'
        | 'date'
        | 'datetime'
        | 'boolean';

    /**
     * Zarovnání
     */
    align?:
        | 'left'
        | 'center'
        | 'right';

    /**
     * Vlastní formátování hodnoty
     */
    formatter?: (value: any, row?: any) => any;

}