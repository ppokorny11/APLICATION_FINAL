import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-duplicate-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './duplicate-modal.html',
  styleUrl: './duplicate-modal.css',
})
export class DuplicateModal {

  @Input() visible = false;

  @Input() title = 'Potvrzení';

  @Input() message = '';

  @Input() confirmText = 'Potvrdit';

  @Input() cancelText = 'Zrušit';

  @Input() loading = false;

  @Output() confirm = new EventEmitter<void>();

  @Output() cancel = new EventEmitter<void>();


  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }

}
