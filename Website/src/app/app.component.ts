import { Component, signal } from '@angular/core';
import { WeatherForecast } from './models/weather-forecast';
import { WeatherForecastService } from './services/weather-forecast.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Website';
  readonly loading = signal(false);
  readonly result = signal<WeatherForecast[] | undefined>(undefined);

  constructor(private weatherForecastService: WeatherForecastService) { }

  getData() {
    this.loading.set(true);
    this.weatherForecastService.get()
      .subscribe((result) => {
        this.result.set(result);
        this.loading.set(false);
      });
  }
}
