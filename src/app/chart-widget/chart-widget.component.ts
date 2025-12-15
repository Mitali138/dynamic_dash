import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
@Component({
  selector: 'app-chart-widget',
  standalone: true,
  imports: [CommonModule,BaseChartDirective],
  templateUrl: './chart-widget.component.html',
  styleUrl: './chart-widget.component.css'
})
export class ChartWidgetComponent {

public barChartLabels: string[] = ['Jan', 'Feb', 'Mar'];

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
  };

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: this.barChartLabels,
    datasets: [
      { label: 'Series A', data: [10, 20, 30] }
    ]
  };
}
