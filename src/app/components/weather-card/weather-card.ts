import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-weather-card',
  templateUrl: './weather-card.html',
  imports: [DatePipe]
})
export class WeatherCard {
  @Input() day: any;
}