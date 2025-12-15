import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface WeatherData {
  city: string;
  temperature: number;
}

@Component({
  selector: 'app-widget-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './widget-weather.component.html',
  styleUrl: './widget-weather.component.css'
})
export class WidgetWeatherComponent {
weatherList: WeatherData[] = [];
  loading = true;

  constructor() {}

  ngOnInit(): void {
    this.fetchWeather();
  }

  fetchWeather(): void {
    // Mock weather data
    setTimeout(() => {
      this.weatherList = [
        { city: 'Indore', temperature: 28 },
        { city: 'Delhi', temperature: 32 },
        { city: 'Mumbai', temperature: 30 }
      ];
      this.loading = false;
    }, 1000); // simulate API delay
  }
}
