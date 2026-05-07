import { CommonModule } from '@angular/common';
import { Component, effect, EventEmitter, Input, Output, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { AUTH } from '../../../constants/auth.services';
import { ICONS } from '../../../constants/icons';

@Component({
  selector: 'app-confirm-online',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-online.html',
  styleUrl: '../css/confirm.css'
})


export class ConfirmOnline {

  readonly ICON = ICONS;
  readonly ONLINE = AUTH;

  @Input() visible = false;

  @Input() title = 'Potvrzení';
  @Input() message = '';
  @Input() confirmText = 'Potvrdit';
  @Input() cancelText = 'Zrušit';

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  users = signal<any[]>([]);

  constructor(private api: ApiService) {
    effect(() => {
      if (this.visible) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    });
  }

  ngOnInit() {
    this.load();
  }

  onConfirm() {
    this.confirmed.emit();
  }

  onCancel() {
    this.cancelled.emit();
  }

  load() {
    this.api.get('/api/online-users').subscribe((res: any) => {
      this.users.set(res);
    });
  }

}
