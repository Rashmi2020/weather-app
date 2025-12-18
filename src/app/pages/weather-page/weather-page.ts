import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather';
import { CitySelector } from '../../components/city-selector/city-selector';
import { WeatherList } from '../../components/weather-list/weather-list';

@Component({
  selector: 'app-weather-page',
  templateUrl: './weather-page.html',
  imports: [CommonModule, CitySelector, WeatherList]
})
export class WeatherPage {
  forecast: any = null;

  constructor(private weatherService: WeatherService) {}

  onCityChange(city: string) {
    if(!city) {
      this.forecast = null;
      return;
    }
    this.weatherService.getForecast(city).subscribe(data => {
      this.forecast = data;
    });
  }
}