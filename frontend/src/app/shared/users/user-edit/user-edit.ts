import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { USER } from '../../../constants/user';
import { GLOBAL } from '../../../constants/global';
import { ICONS } from '../../../constants/icons';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-edit.html',
  styleUrl: '../../css/forms.css',
})
export class UserEdit {

  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;
  readonly USER = USER;

  id!: number;

  roles = signal<any[]>([]);

  title = signal(this.USER.FORM.USER_EDIT);
  button = signal(this.GLOBAL.BUTTONS.EDIT);

  private fb = inject(FormBuilder);

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) { }

  form = this.fb.group({
    first_name: ['', Validators.required],
    surname: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    role_id: [null, Validators.required],
    street: [''],
    city: [''],
    zip_code: ['']
  });

  fc = this.form.controls;

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadRoles();
    
  }

  loadRoles() {
    this.api.get('/api/roles').subscribe((res: any) => {
      this.roles.set(res);
      this.loadUser();
    });
  }

  loadUser() {
    this.api.get(`/api/users/${this.id}`).subscribe((user: any) => {
      this.form.patchValue({
        first_name: user.first_name,
        surname: user.surname,
        email: user.email,
        phone: user.phone,
        role_id: user.role_id,
        street: user.street,
        city: user.city,
        zip_code: user.zip_code
      });

    });
  }

  submit() {
    if (this.form.invalid) return;
    this.api.put(`/api/users/${this.id}`, this.form.value)
      .subscribe({
        next: (res) => {
          alert(this.USER.FORM_MESSAGE.USER_UPDATED);
          this.router.navigate(['/user/list']);
        },
        error: (err) => {
          console.error('ERROR', err);
        }
      });
  }

  formReset() {
    this.loadUser(); // reset na původní hodnoty
  }

  back() {
    return this.router.navigate(['/user/list']);
  }

}
