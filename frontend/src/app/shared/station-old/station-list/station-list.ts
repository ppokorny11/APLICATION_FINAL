import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TRAFOSTATION } from '../../../constants/trafostation';
import { GLOBAL } from '../../../constants/global';
import { ICONS } from '../../../constants/icons';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';
// EXPORT
import { ExportService } from '../../export/services/export.service';
import { ExportColumn } from '../../export/interfaces/export-column.interface';

@Component({
  selector: 'app-station-list',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './station-list.html',
  styleUrls: ['../css/station.css', '../../css/forms.css'],
})
export class StationList {

  readonly STATION = TRAFOSTATION;
  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;
  title = signal(this.STATION.PAGE_TITLE.LIST);

  private api = inject(ApiService);
  private router = inject(Router);
  private exportService = inject(ExportService);

  displayedColumns = [
    'id',
    'rok',
    'id_stanice',
    'obec',
    'oblast',
    'provoz',
    'oznaceni_stanice',
    'ulice',
    'cislo_popisne',
    'sim_ip',
    'konec_zaruky'
  ];

  stations = signal<any[]>([]);

  constructor() {

  }

  ngOnInit() {
    this.load();
  }

  /* SEARCH AND SORTING */
  search = signal('');
  total = signal(0);
  page = signal(1);
  limit = signal(1000);

  sort = signal('id');
  dir = signal<'asc' | 'desc'>('desc');

  load() {
    this.api.get('/api/stations-old', {
      params: {
        search: this.search(),
        page: this.page(),
        limit: this.limit(),
        sort: this.sort(),
        dir: this.dir()
      }
    }).subscribe((res: any) => {
      this.stations.set(res.data);
      this.total.set(res.total);
    });
  }


  changeLimit(value: number) {
    this.limit.set(value);
    this.page.set(1);
    this.load();
  }

  // SEARCH
  private searchTimeout: any;

  onSearch(value: string) {
    this.search.set(value);

    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.load();
    }, 300);
  }

  /* SORTING */
  changeSort(field: string) {
    if (this.sort() === field) {
      this.dir.set(this.dir() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sort.set(field);
      this.dir.set('asc');
    }

    this.load();
  }

  /* PAGGINATOR */
  //totalPages = computed(() => Math.ceil(this.total() / this.limit()));

  /*
  next() {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
      this.load();
    }
  }

  prev() {
    if (this.page() > 1) {
      this.page.set(this.page() - 1);
      this.load();
    }
  }
  */

  // edit station
  editStation(row: any) {
    return this.router.navigate(['station/basic', row.id]);
  }

  // duplicate station
  duplicateStation(row: any) {
    return this.router.navigate(['station/duplicate', row.id]);
  }

  // EXPORT COLUMNS
  get exportColumns() {
    return [
      {
        key: 'rok',
        title: this.STATION.STATION_A
      },

      {
        key: 'id_stanice',
        title: this.STATION.STATION_B
      },

      {
        key: 'obec',
        title: this.STATION.STATION_C
      },

      {
        key: 'oblast',
        title: this.STATION.STATION_D
      },

      {
        key: 'provoz',
        title: this.STATION.STATION_E
      },

      {
        key: 'oznaceni_stanice',
        title: this.STATION.STATION_F
      },

      {
        key: 'ulice',
        title: this.STATION.STATION_G
      },

      {
        key: 'cislo_popisne',
        title: this.STATION.STATION_H
      },

      {
        key: 'sim_ip',
        title: this.STATION.STATION_P
      },

      {
        key: 'konec_zaruky',
        title: this.STATION.STATION_AV
      }
    ];
  }

  // EXPORT TO EXCEL
  exportExcel(): void {
    this.exportService.exportExcel(
      this.stations(),
      this.exportColumns,
      {
        filename: 'Vymenikove_stanice_stare',
        sheetName: 'Výměníkové stanice staré',
        title: 'Seznam starých výměníkových stanic',
        author: 'TERMONTA Praha a.s.'
      }
    );

  }


  // EXPORT TO PDF
  exportPdf() {

    this.exportService.exportPdf(

      this.stations(),

      this.exportColumns,

      {

        filename: 'Vymenikove_stanice_stare',

        title: 'Seznam starých výměníkových stanic',

        author: 'TERMONTA Praha a.s.'

      }

    );
  }


}
