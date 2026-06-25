export const ExchangerStation = {
    TITLE: {
        EXCHNAGER_LIST: 'Seznam výměníkových stanic',
        EXCHANGER_ADD: 'Přidat',
        EXCHANGER_EDIT: 'Upravit',
        EXCHANGER_COPY: 'Kopírovat',
        EXCHANGER_DUPLICATE: 'Duplikovat',
        EXACHANGER_PART: 'část',
        EXCHANGER_BASIC: 'Obecné',
        EXCHANGER_SITE: 'Sítě',
        EXCHANGER_SOFTWARE: 'Software',
        EXCHANGER_DOCUMENTATION: 'Dokumentace - Projekt',
        EXCHANGER_VISUALIZATION: 'Vizualizace',
        EXCHANGER_DEFAULT: 'výměníkovou stanici',
        SEARCH: 'Vyhledávání ...',
        PREVIOUS: 'Předchozí',
        NEXT: 'Další',
        PAGE: 'Strana',
        TOTAL: 'Celkem',
        LOADING: 'Nahrávání ...'
    },

    BUTTONS: {
        ADD: 'Přidat',
        EDIT: 'Upravit',
        DELETE: 'Smazat',
        BACK: 'Zpět',
        BACK_ALL: 'Zpět na seznam stanic',
        ADD_DUPLICATE_STATION: 'Kopírovat data do nové stanice'
    },

    BASIC: {
        YEAR: 'Rok',
        STATION_ID: 'ID stanice',
        STATION_DESIGNATION: 'Označení stanice',
        CITY: 'Obec',
        AREA: 'Oblast',
        STREET: 'Ulice',
        DESCRIPTIVE_NUMBER: 'Číslo popisné',
        TRAFFIC: 'Provoz',
        ENTRANCE_TO_AREA: 'Vchod do objektu GPS',
        PLACE_KPS_GPS: 'Umístění KPS/GPS',
        NOTE_BASIC: 'Poznámka',
        PROCUREMENT_TECHNICAN: 'Technik zakázek',
        AREA_MANAGER: 'Správce oblasti'
    },

    SITE: {
        MODBUS_ADDRESS: 'Adresa MODBUS',
        PROFIBUS_ADDRESS: 'Adresa PROFIBUS',
        STATION_TYPE: 'Typ modemu',
        MODBUS_TRANSFER: 'Převodník MODBUS',
        SIP_IP: 'SIM / IP',
        IP_SET: 'Nastavení IP',
        SIGNAL: 'Signál',
        NOTE_SITE: 'Poznámka',
        
        // HEAT METERS
        HEAT_METERS: 'Měřiče tepla',
        MT_1: 'MT 1',
        MT_2: 'MT 2',
        MT_3: 'MT 3',
        MT_4: 'MT 4',
        MT_5: 'MT 5',
        MT_6: 'MT 6',
        MT_7: 'MT 7',
        MT_8: 'MT 8',
        HEAT_METERS_NOTE: 'Poznámka'

    },

    SOFTWARE: {
        PROJECT_NAME: 'Název projektu',
        STATUE_VS: 'Stav VS',
        SCOPE_WEB: 'Scope WEB',
        FUTURE_REPAIR: 'Budoucí úprava',
        CHAIN: 'Řetízek',
        OPERATION_SYSTEM: 'OS',
        SOFTWARE_VERSION: 'Verze softwaru',
        DATE_OF_GO: 'Datum zprovoznění',
        UUID: 'UUID',
        SOFTWARE_DONE: 'Software hotový',
        SOFTWARE_AUTHOR: 'Autor software',
        APLICATION: 'Aplikace',
        HMI: 'HMI',
        MAP: 'MAP',
        WEB: 'WEB',
        VISUALIZATION: 'Vizualizace',
        NOTE_SOFTWARE: 'Poznámka',
        STATUE_VS_1: 'Nespuštěno',
        STATUE_VS_2: 'Spuštěno'
    },

    DOCUMENTATION: {
        PROJECT_DOCUMENTATION: 'Projekt',
        ARCHIVE_NUMBER: 'Archivní číslo',
        ORDER_ACCOUNT: 'Konto zakázky',
        INVESTOR: 'Investor',
        PROJECT_SPONSOR: 'Zadavatel projektu',
        DATE_OF_START: 'Datum zadání',
        APPROVAL_OF_PROJECT_DOCUMENTATION: 'Schválení projektové dokumentace',
        APPROVAL_OF_REAL: 'Skutečné schválení',
        // DSP nad DSPS are the same
        DSPS: 'DSPS',
        DSP_NAME: 'Jméno',
        DSP: 'DSP',
        DSP_DATE: 'Datum',
        DSP_WHERE: 'Komu',
        DSP_REVISION: 'Revize DSP',
        DSP_PAR: 'PAR',
        DSP_REVISION_1: 'Revize 1',
        DSP_REVISION_2: 'Revize 2',
        DSP_REVISION_3: 'Revize 3',
        DSP_REVISION_4: 'Revize 4',
        DSP_REVISION_5: 'Revize 5',
        DSP_NOTE: 'Poznámka'
    },

    VISUALIZATION: {

    },

    ADDED_INFORMATION: {
        ADDED_INFORMATION: 'Doplňující informace',
        DATE_OF_DELIVERY_TO_CUSTOMER: 'Datum předání zákazníkovi',
        GUARANTEE_END: 'Konec záruky',
        GUARANTEE_MONTH: 'Záruka (měsíce)',
        INVOICE_EMITED: 'Datum vystavení faktury',
        INVOICE_NUMBER: 'Faktura číslo',
        INVOICE_EMITED_NUMBER: 'Číslo vystavené faktury',
        INVOICE_EMITED_BY: 'Fakturu vystavil',
        INVOICE_PRICE: 'Cena bez DPH',
        INVOICE_PRICE_VAT: 'Cena s DPH',
        NOTE_ADDED_INFORMATION: 'Poznámka'
    },

    MESSAGES: {
        BASIC_ADD: 'Obecné parametry výměníkové stanice byly uloženy.',
        BASIC_EDIT: 'Obecné parametry výměníkové stanice byly upraveny.',
        SITE_ADD: 'Síťové parametry výměníkové stanice byly uloženy.',
        SITE_EDIT: 'Síťové parametry výměníkové stanice byly upraveny.',
        SOFTWARE_ADD: 'Softwarové parametry výměníkové stanice byly uloženy.',
        SOFTWARE_EDIT: 'Softwarové parametry výměníkové stanice byly upraveny.',
        DOCUMENTATION_ADD: 'Dokumentace výměníkové stanice byla uložena.',
        DOCUMENTATION_EDIT: 'Dokumentace výměníkové stanice byla upravena.',
        VIZUALIZATION_ADD: 'Vizualizace výměníkové stanice byla uložena.',
        VIZUALIZATION_EDIT: 'Vizualizace výměníkové stanice byla upravena.',
        ERROR_REQUIRED: 'Toto pole je povinné!',
        ERROR_NUMBER: 'Toto pole může být jen číslo!',
        ERROR_PATTERN: 'Pole rok musí obsahovat 4 číslice!',
        DELETE: 'Chcete opravdu smazat tuto stanici!'
    }
}