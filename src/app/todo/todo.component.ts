import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit {
// todos: string[] = [];
//   add(val: string) {
//     this.todos.push(val);
//   }

todos: { id: number; task: string }[] = [];
  newTask: string = '';

  ngOnInit() {
    // Load todos from localStorage
    const saved = localStorage.getItem('todos');
    this.todos = saved ? JSON.parse(saved) : [];
  }

  add() {
    if (!this.newTask.trim()) return;
    this.todos.push({ id: Date.now(), task: this.newTask.trim() });
    this.newTask = '';
    this.save();
  }

  edit(todo: { id: number; task: string }) {
    const updatedTask = prompt('Edit task', todo.task);
    if (updatedTask !== null && updatedTask.trim() !== '') {
      todo.task = updatedTask.trim();
      this.save();
    }
  }

  remove(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save();
  }

  save() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
}
