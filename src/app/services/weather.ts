import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = 'fe3695759da76e0c9dcaf566634a08ed';
  private baseUrl = 'https://api.openweathermap.org/data/2.5/forecast';

  constructor(private http: HttpClient) {}

  getForecast(city: string): Observable<any> {
    if (!city) return of(null);

    return this.http.get(
      `${this.baseUrl}?q=${city}&appid=${this.apiKey}&units=metric`
    );
  }
}