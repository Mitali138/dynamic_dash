import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StorageService } from '../services/storage.service';
import { TodoComponent } from '../todo/todo.component';
import { WidgetWeatherComponent } from '../widget-weather/widget-weather.component';
import { ChartWidgetComponent } from '../chart-widget/chart-widget.component';
import { NotesWidgetComponent } from '../notes-widget/notes-widget.component';
import { DragDropModule } from '@angular/cdk/drag-drop'; 


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    TodoComponent,
    WidgetWeatherComponent,
    ChartWidgetComponent,
    NotesWidgetComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  widgets: any[] = [];

  constructor(private storage: StorageService) {}

  ngOnInit() {
    this.widgets = this.storage.load('dashboard');
  }

  addWidget(type: string) {
    this.widgets.push({ id: Date.now(), type });
    this.save();
  }

  removeWidget(id: number) {
    this.widgets = this.widgets.filter(w => w.id !== id);
    this.save();
  }

  save() {
    this.storage.save('dashboard', this.widgets);
  }
}
