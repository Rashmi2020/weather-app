import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherCard } from '../weather-card/weather-card';

@Component({
  selector: 'app-weather-list',
  templateUrl: './weather-list.html',
  imports: [CommonModule, WeatherCard]
})
export class WeatherList {
  // @Input() forecast: any;

  // get dailyForecast() {
  //   const days: any = {};
  //   this.forecast.list.forEach((item: any) => {
  //     const date = item.dt_txt.split(' ')[0];
  //     if (!days[date]) days[date] = item;
  //   });
  //   return Object.values(days).slice(0, 5);
  // }

  @Input() forecast: any;

get dailyForecast() {
  if (!this.forecast || !this.forecast.list) {
    return [];
  }

  const result: any[] = [];
  const seenDates = new Set<string>();

  for (const item of this.forecast.list) {
    const date = item.dt_txt.split(' ')[0];

    if (!seenDates.has(date)) {
      seenDates.add(date);
      result.push({
        date: new Date(item.dt_txt),
        temp: item.main.temp,
        wind: item.wind.speed,
        description: item.weather[0].description,
        icon: item.weather[0].icon
      });
    }
  }

  return result.slice(0, 5);
}
}