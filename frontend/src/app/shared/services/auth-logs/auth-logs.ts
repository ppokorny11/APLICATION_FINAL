import { Component, OnInit, signal } from '@angular/core';
import { interval } from 'rxjs';
import { AUTH } from '../../../constants/auth.services';
import { ICONS } from '../../../constants/icons';
import { ApiService } from '../../../core/services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-logs.html',
  styleUrl: './auth-logs.css',
})
export class AuthLogs implements OnInit {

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
    /*
    this.api.get('/api/auth-logs').subscribe((res: any) => {
      //console.log(res); // 🔥 přidej
      this.users.set(res);
    });
    */
  }

}
