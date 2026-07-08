export interface ExportOptions {

    /**
     * Název exportovaného souboru
     */
    filename: string;

    /**
     * Název listu (Excel)
     */
    sheetName?: string;

    /**
     * Nadpis dokumentu
     */
    title?: string;

    /**
     * Podnadpis
     */
    subtitle?: string;

    /**
     * Autor exportu
     */
    author?: string;

    /**
     * Firma
     */
    company?: string;

    /**
     * Logo
     */
    logo?: string;

    /**
     * Orientace PDF
     */
    orientation?:
        | 'portrait'
        | 'landscape';

}