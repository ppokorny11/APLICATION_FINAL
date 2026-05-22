import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { SETTINGS_LABELS } from '../../../constants/settings';
import { ICONS } from '../../../constants/icons';
import { GLOBAL } from '../../../constants/global';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ConfirmModal } from '../../confirm-modal/confirm-modal';

@Component({
  selector: 'app-settings-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmModal],
  templateUrl: './settings-list.html',
  styleUrls: ['./settings-list.css', '../../css/forms.css'],
})

export class SettingsList {

  readonly ROLES = SETTINGS_LABELS;
  readonly ICON = ICONS;
  readonly GLOBAL = GLOBAL;
  title = signal(this.ROLES.PERMISSION.ROLE_LIST)

  constructor(private api: ApiService, private router: Router){}

  ngOnInit() {
    this.loadData();
  }

  // load data
  roles = signal<any[]>([]);
  deleteTitle = signal(this.ROLES.DELETE_ROLES.TITLE);

  loadData() {
    this.api.get('/api/settings/roles').subscribe((res: any) => {
      this.roles.set(res.data);
    });
  }

  // create permission
  createPremission() {
    return this.router.navigate(['/settings/create']);
  }

  // edit permission
  editRoles(roleId: number) {
    return this.router.navigate(['settings/edit/', roleId])
  }

  // delete permission
  // confirm delete
  confirmVisible = signal(false);
  selectedRole = signal<any>(null);

  openDelete(role: any) {
    this.selectedRole.set(role);
    this.confirmVisible.set(true);
  }

  cancelDelete() {
    this.confirmVisible.set(false);
  }

  // -------------------
  confirmDelete() {
    const role = this.selectedRole();

    this.api.delete(`/api/settings/roles/${role.id}`)
      .subscribe(() => {
        this.confirmVisible.set(false);
        this.loadData();
      });
  }

  // activate / deactivate role
  activateRole(role: any) {
    this.api.put(`/api/settings/roles/active/${role.id}`, {})
      .subscribe(() => {
        //console.log(user.id);
        this.loadData();
      });
  }

  deactivateRole(role: any) {
    this.api.put(`/api/settings/roles/deactive/${role.id}`, {})
      .subscribe(() => {
        //console.log(user.id);
        this.loadData();
      });
  }

}
