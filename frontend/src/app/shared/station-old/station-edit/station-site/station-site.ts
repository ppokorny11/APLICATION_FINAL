import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../core/services/api.service';
import { ExchangerStation } from '../../../../constants/exchangerStation';
import { TRAFOSTATION } from '../../../../constants/trafostation';
import { GLOBAL } from '../../../../constants/global';
import { ICONS } from '../../../../constants/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { StationHeader } from '../../../components/station-header/station-header';

@Component({
  selector: 'app-station-site',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, StationHeader],
  templateUrl: './station-site.html',
  styleUrls: ['../../css/station.css','../../../css/forms.css'],
})
export class StationSite {
  @Output() saved = new EventEmitter<void>();

  readonly STATION = TRAFOSTATION;
  readonly EXCHANGER = ExchangerStation;
  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;
  title = signal(this.STATION.PAGE_TITLE);
  button_add = signal(this.EXCHANGER.BUTTONS.EDIT);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id!: number;

  form = this.fb.group({
    adresa_modbus: [''],
    adresa_profibus: [''],
    sitovy_prvek: [''],
    stav_vs: [''],
    sim_ip: [''],
    nastaveni_ip: [''],
    scope_web: [''],
    signal_item: ['']
  });

  get fc() {
    return this.form.controls;
  }

  // header
  station =signal<any>(null);

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/stations-old/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res);
      this.station.set(res);
    });
  }

  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/stations-old/site/${this.id}`, this.form.value).subscribe({
      next: () => {
        alert(this.EXCHANGER.MESSAGES.SITE_EDIT)
      }
    });
  }

  // segment set
  stationBasic() {
    const id = this.route.snapshot.paramMap.get('id')
    if (id === '') {
      this.router.navigate(['station/basic']);
    } else {
      this.router.navigate(['station/basic', id]);
    }
  }

  stationSite() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['station/site', id]);
  }

  stationSoftware() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['station/software', id]);
  }

  stationDocumentation() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['station/documentation', id]);
  }

  stationList() {
    return this.router.navigate(['station/list']);
  }

  get hasId(): boolean {
    return !!this.route.snapshot.paramMap.get('id');
  }


}
