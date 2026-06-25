import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../core/services/api.service';
import { ExchangerStation } from '../../../../constants/exchangerStation';
import { ICONS } from '../../../../constants/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { StationHeader } from '../../../components/station-header/station-header';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-exchanger-site',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StationHeader],
  templateUrl: './exchanger-site.html',
  styleUrls: ['../../css/exchanger.css', '../../../css/forms.css'],
})

export class ExchangerSite {
  @Output() saved = new EventEmitter<void>();

  readonly EXCHANGER = ExchangerStation;
  readonly ICON = ICONS;
  title = signal(this.EXCHANGER.TITLE.EXCHANGER_EDIT);
  button_add = signal(this.EXCHANGER.BUTTONS.EDIT);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // permissions
  auth = inject(AuthService);
  viewMode = this.auth.user()?.role_id === 7;
  displayMode = this.auth.user()?.role_id === 12;

  id!: number;

  form = this.fb.group({
    adresa_modbus: [''],
    adresa_profibus: [''],
    typ_stanice: [''],
    prevodnik_modbus: [''],
    sim_ip: [''],
    nastaveni_ip: [''],
    signal_item: [''],
    mt_1: [''],
    mt_2: [''],
    mt_3: [''],
    mt_4: [''],
    mt_5: [''],
    mt_6: [''],
    mt_7: [''],
    mt_8: [''],
    poznamka_site: ['']
  });

  get fc() {
    return this.form.controls;
  }

  // set header
  station = signal<any>(null);

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/exchangers/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res);
      this.station.set(res);
    });
  }

  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/exchangers/site/${this.id}`, this.form.value).subscribe(() => {
      alert(this.EXCHANGER.MESSAGES.SITE_EDIT);
      this.router.navigate(['/exchanger/site', this.id]);
    });
  }


  // segment set
  stationBasic() {
    const id = this.route.snapshot.paramMap.get('id')
    if (id === '') {
      this.router.navigate(['exchanger/basic']);
    } else {
      this.router.navigate(['exchanger/basic', id]);
    }
  }

  stationSite() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['exchanger/site', id]);
  }

  stationSoftware() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['exchanger/software', id]);
  }

  stationDocumentation() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['exchanger/documentation', id]);
  }

  stationVizualization() {
    const id = this.route.snapshot.paramMap.get('id')
    this.router.navigate(['exchanger/vizualization', id]);
  }

  stationList() {
    return this.router.navigate(['exchanger/list']);
  }

  get hasId(): boolean {
    return !!this.route.snapshot.paramMap.get('id');
  }

  // toogle segment - main
  activeSection: string | null = null;

  toggle(section: string) {
    this.activeSection = this.activeSection === section ? null : section;
  }


}
