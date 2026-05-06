import { Component, inject, signal } from '@angular/core';
import { RoleService } from '../../../core/services/role.service';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [],
  templateUrl: './role-list.html',
  styleUrl: '../css/role.css',
})
export class RoleList {

  private service = inject(RoleService);

  roles = signal<any[]>([]);

  ngOnInit() {
    this.service.getRoles().subscribe((r: any) => this.roles.set(r));
  }

  edit(role: any) {
    // router navigate
  }

}
