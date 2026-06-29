import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../../core/services/api.service';
import { ExchangerStation } from '../../../../constants/exchangerStation';
import { ICONS } from '../../../../constants/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { StationHeader } from '../../../components/station-header/station-header';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-exchanger-basic',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, StationHeader],
  templateUrl: './exchanger-basic.html',
  styleUrls: ['../../css/exchanger.css', '../../../css/forms.css'],
})
export class ExchangerBasic {

  @Output() saved = new EventEmitter<void>();

  readonly EXCHANGER = ExchangerStation;
  readonly ICON = ICONS;
  title = signal(this.EXCHANGER.TITLE.EXCHANGER_EDIT);
  button_add = signal(this.EXCHANGER.BUTTONS.EDIT);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  auth = inject(AuthService);
  viewMode = this.auth.user()?.role_id === 12;
  displayMode = this.auth.user()?.role_id === 12;

  id!: number;

  form = this.fb.group({
    rok: ['', [ 
      Validators.required,
      Validators.pattern(/^\d{4}$/)
      ]
    ],
    id_stanice: ['', Validators.required],
    oznaceni_stanice: ['', Validators.required],
    obec: ['', Validators.required],
    oblast: ['', Validators.required],
    ulice: [''],
    cislo_popisne: [''],
    provoz: [''],
    vchod_do_objektu_gps: [''],
    umisteni_kps_gps: [''],
    technik_zakazek: [''],
    spravce_oblasti: [''],
    poznamka_basic: ['']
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

    this.api.put(`/api/exchangers/basic/${this.id}`, this.form.value).subscribe(() => {
        alert(this.EXCHANGER.MESSAGES.BASIC_EDIT);
        this.router.navigate(['/exchanger/basic', this.id]);
      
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


}
