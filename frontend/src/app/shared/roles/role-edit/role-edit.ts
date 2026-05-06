import { Component, inject, signal } from '@angular/core';
import { RoleService } from '../../../core/services/role.service';

@Component({
  selector: 'app-role-edit',
  standalone: true,
  imports: [],
  templateUrl: './role-edit.html',
  styleUrl: './role-edit.css',
})
export class RoleEdit {

  private service = inject(RoleService);

  permissions = signal<any[]>([]);
  selected = signal<number[]>([]);

  roleId!: number;

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getPermissions().subscribe((p: any) => {
      this.permissions.set(p);
    });

    this.service.getRole(this.roleId).subscribe((r: any) => {
      this.selected.set(r.permissions);
    });
  }

  toggle(id: number) {
    const current = this.selected();

    if (current.includes(id)) {
      this.selected.set(current.filter(p => p !== id));
    } else {
      this.selected.set([...current, id]);
    }
  }

  save() {
    this.service.updatePermissions(this.roleId, this.selected())
      .subscribe(() => alert('Uloženo'));
  }

}
