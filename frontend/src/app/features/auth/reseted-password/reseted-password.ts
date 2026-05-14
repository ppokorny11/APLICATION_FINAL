import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { GLOBAL } from '../../../constants/global';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reseted-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reseted-password.html',
  styleUrl: '../css/login.css',
})
export class ResetedPassword {
  readonly GLOBAL = GLOBAL;
  year = new Date().getFullYear();
  YEAR = signal(this.year);

  constructor(private router: Router){}

  onLogin() {
    return this.router.navigate(['/login']);
  }
}
