import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notes-widget',
  standalone: true,
  imports: [],
  templateUrl: './notes-widget.component.html',
  styleUrl: './notes-widget.component.css'
})
export class NotesWidgetComponent implements OnInit{
note: string = '';
  localStorageKey = 'my-notes-widget';

  constructor() {}

  ngOnInit(): void {
    // Load saved note from localStorage
    const savedNote = localStorage.getItem(this.localStorageKey);
    if (savedNote) {
      this.note = savedNote;
    }
  }

  onNoteChange(event: any): void {
    this.note = event.target.value;
    // Autosave to localStorage
    localStorage.setItem(this.localStorageKey, this.note);
  }
}
