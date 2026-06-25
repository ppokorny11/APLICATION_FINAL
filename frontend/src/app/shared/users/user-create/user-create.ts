import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { USER } from '../../../constants/user';
import { GLOBAL } from '../../../constants/global';
import { ICONS } from '../../../constants/icons';
import { UserService } from '../../../core/services/user.service';
import { RoleService } from '../../../core/services/role.service';
import { Router } from '@angular/router';
import { emailExistsValidator } from '../../../core/validators/email.validator';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-create.html',
  styleUrl: '../../css/forms.css',
})
export class UserCreate {

  readonly GLOBAL = GLOBAL;
  readonly ICON = ICONS;
  readonly USER = USER;
  title = signal(USER.FORM.USER_ADD);
  button = signal(GLOBAL.BUTTONS.ADD);

  private fb = inject(FormBuilder);
  private service = inject(UserService);
  private roleService = inject(RoleService);
  private router = inject(Router);


  form = this.fb.group({
    first_name: ['', Validators.required],
    surname: ['', Validators.required],
    email: ['', [
      Validators.required, 
      Validators.email,
      //emailExistsValidator
    ]],
    phone: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{9}$/) // 🔥 9 číslic
    ]],
    role_id: ['', Validators.required],
    street: [''],
    city: [''],
    zip_code: ['', [
      Validators.pattern(/^[0-9]{5,7}$/) // 🔥 5–7 číslic
    ]]
  });

  // 🔥 zkratka pro template (už používáš)
  get fc() {
    return this.form.controls;
  }

  // roles
  roles = signal<any[]>([]);

  ngOnInit() {
    this.roleService.getRoles().subscribe((r: any) => {
      this.roles.set(r);
    });
  }

  error = signal('');

  submit() {
    if (this.form.invalid) return;

    this.service.create(this.form.value).subscribe({ 
      next: (res) => { 
        
        if(confirm(USER.FORM_MESSAGE.USER_CREATED + USER.FORM_MESSAGE.USER_CREATED_2)) {
          this.router.navigate(['/user/list']);
        }
        
        //
        return this.router.navigate(['/user/list']);
      },
      error: (err) => {
        
        if(err.status === 500) {
          this.error.set(USER.ERRORS.EMAIL_EXISTS);
        }
        
      }
    });
  }

  formReset(){
    return this.form.reset();
  }

  back(){
    return this.router.navigate(['user/list']);
  }

}
