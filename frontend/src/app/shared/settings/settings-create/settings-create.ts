import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SETTINGS_LABELS } from '../../../constants/settings';
import { GLOBAL } from '../../../constants/global';
import { ICONS } from '../../../constants/icons';
import { ApiService } from '../../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './settings-create.html',
  styleUrls: ['./settings-create.css', '../../css/forms.css'],
})
export class SettingsCreate {

  readonly SETTING = SETTINGS_LABELS;
  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;
  title = signal(this.SETTING.PERMISSION.ROLE_CREATE);
  button = signal(this.GLOBAL.BUTTONS.ADD);

  // injection
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);

  form = this.fb.group({
    'role_id': ['', Validators.required],
    'name': ['', Validators.required],
    'cz': ['', Validators.required],
    'en': ['', Validators.required],
    'description': ['', Validators.required]
  });

  // 🔥 zkratka pro template (už používáš)
  get fc() {
    return this.form.controls;
  }

  submit() {
    if(this.form.invalid) return;

    this.api.post('/api/settings/roles', this.form.value).subscribe({
      next: () => {
        alert(this.SETTING.MESSAGES.ROLE_ADD),
        this.router.navigate(['/settings/list'])
      },
      error: (err) => {
        console.log.apply(err)
      }
    });
  }

  formReset(){
    return this.form.reset();
  }

  back(){
    return this.router.navigate(['settings/list']);
  }

}
