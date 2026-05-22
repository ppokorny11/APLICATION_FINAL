import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../../core/services/api.service';
import { ExchangerStation } from '../../../../constants/exchangerStation';
import { ICONS } from '../../../../constants/icons';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-exchanger-basic-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './exchanger-basic-create.html',
  styleUrls: ['../../css/exchanger.css', '../../../css/forms.css'],
})

export class ExchangerBasicCreate {

  @Output() saved = new EventEmitter<void>();

  readonly EXCHANGER = ExchangerStation;
  readonly ICON = ICONS;
  title = signal(this.EXCHANGER.TITLE.EXCHANGER_ADD);
  button_add = signal(this.EXCHANGER.BUTTONS.ADD);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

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

  ngOnInit() {

  }

  save() {
    if (this.form.invalid) return;

    this.api.post(`/api/exchangers/basic/`, this.form.value).subscribe((res: any) => {
        alert(this.EXCHANGER.MESSAGES.BASIC_ADD);
        this.router.navigate(['/exchanger/basic', res.id]);
      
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
