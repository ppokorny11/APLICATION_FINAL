import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OTHERS } from '../../../constants/others';
import { ICONS } from '../../../constants/icons';
import { ApiService } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-contact-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-edit.html',
  styleUrl: '../../css/forms.css',
})
export class ContactEdit {

  readonly CONTACT = OTHERS;
  readonly ICON = ICONS;

  title = signal(this.CONTACT.CONTACTS.TITLE_EDIT);
  companyTitle = signal(this.CONTACT.CONTACTS.TITLE_EDIT_COMPANY);
  buttunSave = signal(this.CONTACT.CONTACTS.BUTTON_EDIT);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id!: number;

  form = this.fb.group({
    first_name: ['', Validators.required],
    surname: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mob_phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    position: [''],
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

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/contacts/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res.data);
    });
  }

  save() {
    if (this.form.invalid) return;

    this.api.put(`/api/contacts/${this.id}`, this.form.value).subscribe({
      next: () => {
        alert(this.CONTACT.MESSAGE.UPDATE);
        this.router.navigate(['/contact/list'])
      }
    });
  }

  contactList() {
    this.router.navigate(['/contact/list']);
  }

}
