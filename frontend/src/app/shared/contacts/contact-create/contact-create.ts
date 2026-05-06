import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';
import { OTHERS } from '../../../constants/others';
import { ICONS } from '../../../constants/icons';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-create.html',
  styleUrl: '../../css/forms.css',
})
export class ContactCreate {

  readonly CONTACT = OTHERS;
  readonly ICON = ICONS;

  title = signal(this.CONTACT.CONTACTS.TITLE_ADD);
  companyTitle = signal(this.CONTACT.CONTACTS.TITLE_ADD_COMPANY);
  buttunSave = signal(this.CONTACT.CONTACTS.BUTTON_SAVE);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);

  form = this.fb.group({
    first_name: ['', Validators.required],
    surname: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mob_phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    phone: ['', [Validators.pattern(/^[0-9]{9}$/)]],
    comp_name: [''],
    ico: [''],
    dic: [''],
    street: [''],
    city: [''],
    zip_code: ['']
  });

  get fc() {
    return this.form.controls;
  }

  save() {
    if (this.form.invalid) return;

    this.api.post('/api/contacts', this.form.value).subscribe({
      next: () => {
        alert(this.CONTACT.MESSAGE.SUCCESS),
        this.router.navigate(['/contact/list'])
      },
      error: (err) => {
        console.error(err)
      }
    });
  }

  contactList() {
    this.router.navigate(['/contact/list']);
  }

}
