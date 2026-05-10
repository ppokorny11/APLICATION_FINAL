import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ExchangerStation } from '../../../constants/exchangerStation';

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

}
