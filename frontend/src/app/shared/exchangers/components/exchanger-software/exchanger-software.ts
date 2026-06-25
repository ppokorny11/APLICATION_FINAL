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
  selector: 'app-exchanger-software',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, StationHeader],
  templateUrl: './exchanger-software.html',
  styleUrls: ['../../css/exchanger.css', '../../../css/forms.css'],
})

export class ExchangerSoftware {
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
  viewMode = this.auth.user()?.role_id === 6 || this.auth.user()?.role_id === 7;
  displayMode = this.auth.user()?.role_id === 12;

  id!: number;

  form = this.fb.group({
    nazev_projektu: [''],
    stav_vs: ['Nespuštěno'],
    scope_web: [''],
    retizek: [''],
    datum_zprovozneni: [''],
    verze_sw: [''],
    os: [''],
    bud_uprv: [''],
    uuid: [''],
    software_hotovy: [''],
    software_autor: [''],
    aplikace: [0],
    hmi: [0],
    map: [0],
    web: [0],
    vizualizace: [0],
    poznamka_software: ['']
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

    this.getUsers();
  }

  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/exchangers/software/${this.id}`, this.form.value).subscribe(() => {
      alert(this.EXCHANGER.MESSAGES.SOFTWARE_EDIT);
      this.router.navigate(['/exchanger/software', this.id]);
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

  // get users for select
  users = signal<any[]>([]);

  getUsers() {
    this.api.get('/api/exchangers/users').subscribe((res: any) => {
      this.users.set(res);
    });
  }

}
