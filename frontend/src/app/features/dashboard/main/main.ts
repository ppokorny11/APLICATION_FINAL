import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter, interval } from 'rxjs';

// CONSTANTS
import { ICONS } from '../../../constants/icons';
import { DEFAULT } from '../../../constants/default-layout';
import { ApiService } from '../../../core/services/api.service';

// MODALS
import { ConfirmOnline } from '../../../shared/confirm-modals/confirm-online/confirm-online';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    RouterModule,
  ],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {

  readonly ITEM = DEFAULT;
  readonly ICON = ICONS;

  menuMini = false;
  mobileMenu = false;
  openedMenu: string | null = null;
  dialog: any;

  constructor(public router: Router) {

    router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => {
      this.detectActiveMenu();
    });

    this.detectActiveMenu();
  }

  private api = inject(ApiService);
  
  auth = inject(AuthService);

  ngOnInit() {
    this.api.get('/api/ping').subscribe(); // hned po loadu
    //console.log(this.auth.user());
    //console.log(this.auth.getToken());
    //console.log(this.auth.permissions());
    // 🔥 každých 30s update session
    interval(30000).subscribe(() => {
      this.api.get('/api/ping').subscribe();
      if(this.auth.getToken) { 
        this.api.put(`/api/activity/${this.auth.getToken()}`, {}).subscribe();
      }
    });
  }

  detectActiveMenu() {

    const url = this.router.url;

    if (url.includes('/user')) this.openedMenu = 'user';
    else if (url.includes('/contact')) this.openedMenu = 'contact';
    else if (url.includes('/station')) this.openedMenu = 'station';
    else if (url.includes('/exchanger')) this.openedMenu = 'exchanger';
    else if (url.includes('/report')) this.openedMenu = 'report';
    else if (url.includes('/setting')) this.openedMenu = 'setting';
    else if (url.includes('/service')) this.openedMenu = 'service';
    else this.openedMenu = null;
  }

  toggleMenuMini() {
    this.menuMini = !this.menuMini;
  }

  toggleMobileMenu() {
    this.mobileMenu = !this.mobileMenu;
  }

  closeMobileMenu() {
    this.mobileMenu = false;
  }

  toggleDropdown(id: string) {
    this.openedMenu = this.openedMenu === id ? null : id;
  }

  isOpen(id: string) {
    return this.openedMenu === id;
  }

  isActive(prefix: string) {
    return this.router.url.includes(prefix);
  }

  
  openOnlineUsers(): void {

    this.dialog.open(ConfirmOnline, {

      width: '900px',

      disableClose: true,
      
      data: {
        //users: this.onlineUsers
      }
      
    });
  }
  

  logout() {
    return this.router.navigate(['/logout']);
  }

}
