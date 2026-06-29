import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { ExchangerStation } from '../../../constants/exchangerStation';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-station-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './station-header.html',
  styleUrl: './station-header.css',
})

export class StationHeader {

  readonly HEADER = ExchangerStation;
  @Input() station: any;

  // permissions
  auth = inject(AuthService);
  displayMode = this.auth.user().role_id === 12;

}
