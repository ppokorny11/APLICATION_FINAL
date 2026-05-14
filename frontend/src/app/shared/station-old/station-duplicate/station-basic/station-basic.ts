import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StationHeader } from '../../../components/station-header/station-header';
import { ApiService } from '../../../../core/services/api.service';
import { ExchangerStation } from '../../../../constants/exchangerStation';
import { ICONS } from '../../../../constants/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { DuplicateModal } from '../../../components/duplicate-modal/duplicate-modal';

@Component({
  selector: 'app-station-basic',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, StationHeader, DuplicateModal],
  templateUrl: './station-basic.html',
  styleUrls: ['../../../exchangers/css/exchanger.css', '../../../css/forms.css'],
})
export class StationBasic {

  @Output() saved = new EventEmitter<void>();

  readonly EXCHANGER = ExchangerStation;
  readonly ICON = ICONS;
  title = signal(this.EXCHANGER.TITLE.EXCHANGER_COPY + ' / ' + this.EXCHANGER.TITLE.EXCHANGER_DUPLICATE);
  button_add = signal(this.EXCHANGER.BUTTONS.ADD_DUPLICATE_STATION);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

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
    poznamka_basic: ['']
  });

  get fc() {
    return this.form.controls;
  }

  // set header
  station = signal<any>(null);

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/stations-old/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res);
      this.station.set(res);
    });
  }

  /*
  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/exchangers/duplicate/${this.id}`, this.form.value).subscribe(() => {
      alert(this.EXCHANGER.MESSAGES.BASIC_EDIT);
      this.router.navigate(['/exchanger/basic', this.id]);

    });
  }
  */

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
    return this.router.navigate(['station/list']);
  }

  get hasId(): boolean {
    return !!this.route.snapshot.paramMap.get('id');
  }

  // duplicate.component.ts

  confirmVisible = false;

  finalConfirmVisible = false;

  saving = false;

  // first modal
  openDuplicateConfirm(): void {

    if (!this.form.valid) {
      return;
    }

    this.confirmVisible = true;
  }

  // confirm first modal
  continueDuplicate(): void {

    this.confirmVisible = false;

    this.finalConfirmVisible = true;
  }

  saveDuplicate(): void {

    this.saving = true;

    this.api.post(`/api/stations/duplicate/${this.id}`, this.form.value)
      .subscribe({

        next: () => {

          this.saving = false;

          this.finalConfirmVisible = false;

          alert('Stanice byla úspěšně vytvořena.');
        },

        error: (err) => {

          this.saving = false;

          alert(err.error.message);
        }

      });
  }
}
