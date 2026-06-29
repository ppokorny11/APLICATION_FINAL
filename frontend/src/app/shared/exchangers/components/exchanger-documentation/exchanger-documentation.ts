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
  selector: 'app-exchanger-documentation',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, StationHeader],
  templateUrl: './exchanger-documentation.html',
  styleUrls: ['../../css/exchanger.css', '../../../css/forms.css'],
})
export class ExchangerDocumentation {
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
  viewMode = this.auth.user()?.role_id === 9 || this.auth.user()?.role_id === 6;
  displayMode = this.auth.user()?.role_id === 12;

  id!: number;

  form = this.fb.group({
    archivni_cislo: [''],
    konto_zakazky: [''],
    investor: [''],
    datum_zahajeni: [''],
    schvaleni_projektove: [''],
    zadavatel_jmeno: [''],
    schvaleni_skutecne: [''],
    dsp_komu: [''],
    dsp_datum: [''],
    dsp_revize: [''],
    dsp_poznamka: [''],
    dsp_par: [''],
    dsp_revize_1: [''],
    dsp_revize_1_poznamka: [''],
    dsp_revize_2: [''],
    dsp_revize_2_poznamka: [''],
    dsp_revize_3: [''],
    dsp_revize_3_poznamka: [''],
    dsp_revize_4: [''],
    dsp_revize_4_poznamka: [''],
    dsp_revize_5: [''],
    dsp_revize_5_poznamka: [''],
    dsps_komu: [''],
    dsps_datum: [''],
    dsps_revize: [''],
    dsps_poznamka: [''],
    dsps_par: [''],
    dsps_revize_1: [''],
    dsps_revize_1_poznamka: [''],
    dsps_revize_2: [''],
    dsps_revize_2_poznamka: [''],
    dsps_revize_3: [''],
    dsps_revize_3_poznamka: [''],
    dsps_revize_4: [''],
    dsps_revize_4_poznamka: [''],
    dsps_revize_5: [''],
    dsps_revize_5_poznamka: ['']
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

    this.api.put(`/api/exchangers/documentation/${this.id}`, this.form.value).subscribe(() => {      
      alert(this.EXCHANGER.MESSAGES.DOCUMENTATION_EDIT);
      this.router.navigate(['/exchanger/documentation', this.id]);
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
  activeSection: 'projekt' | 'zadavatel' | 'dsp' | 'dsps' | null = 'projekt';

  toggle(section: 'projekt' | 'zadavatel' | 'dsp' | 'dsps') {
    this.activeSection = this.activeSection === section ? null : section;
  }

  // toogle segment - dsp
  activeRevision: number | null = null;

  toggleRevision(i: number) {
    this.activeRevision = this.activeRevision === i ? null : i;
  }

}
