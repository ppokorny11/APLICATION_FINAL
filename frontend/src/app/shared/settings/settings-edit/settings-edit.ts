import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ICONS } from '../../../constants/icons';
import { SETTINGS_LABELS } from '../../../constants/settings';
import { GLOBAL } from '../../../constants/global';
import { ApiService } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-settings-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './settings-edit.html',
  styleUrls: ['./settings-edit.css', '../../css/forms.css'],
})
export class SettingsEdit {

  readonly SETTING = SETTINGS_LABELS;
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;

  title = signal(this.SETTING.PERMISSION.ROLE_EDIT);
  button = signal(this.GLOBAL.BUTTONS.EDIT);

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id!: number;

  form = this.fb.group({
    'role_id': ['', Validators.required],
    'name': ['', Validators.required],
    'cz': ['', Validators.required],
    'en': ['', Validators.required],
    'description': ['', Validators.required]
  });

  get fc() {
    return this.form.controls;
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.get(`/api/settings/roles/${this.id}`).subscribe((res: any) => {
      this.form.patchValue(res.data);
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.api.put(`/api/settings/roles/${this.id}`, this.form.value).subscribe({
      next: () => {
        alert(this.SETTING.MESSAGES.ROLE_EDIT);
        this.router.navigate(['/settings/list'])
      }
    });

  }

  back() {
    return this.router.navigate(['/settings/list']);
  }

}
