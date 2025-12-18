import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherPage } from './pages/weather-page/weather-page';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,WeatherPage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('weather-app');
}
