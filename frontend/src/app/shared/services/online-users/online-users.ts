import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { AUTH } from '../../../constants/auth.services';
import { ICONS } from '../../../constants/icons';

@Component({
  selector: 'app-online-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './online-users.html',
  styleUrl: '../css/services.css',
})
export class OnlineUsers implements OnInit {

  readonly ONLINE = AUTH;
  readonly ICON = ICONS;

  title = signal(this.ONLINE.ONLINE_USERS.TITLE);

  constructor(private api: ApiService) { }

  users = signal<any[]>([]);

  ngOnInit() {
    this.load();
    //setInterval(() => this.load(), 10000);
    interval(10000).subscribe(() => {
      this.load();
    });
  }



  load() {
    this.api.get('/api/online-users').subscribe((res: any) => {
      //console.log(res); // 🔥 přidej
      this.users.set(res);
    });
  }

}
