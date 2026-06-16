import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

type FilterType = 'all' | 'pending' | 'completed';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  newTask = '';
  filter: FilterType = 'all';

  tasks: Task[] = [
    { id: 1, title: 'Criar projeto Angular', completed: true },
    { id: 2, title: 'Implementar lista de tarefas', completed: false },
    { id: 3, title: 'Publicar no GitHub', completed: false }
  ];

  constructor() {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }
  }

  get filteredTasks(): Task[] {
    if (this.filter === 'pending') {
      return this.tasks.filter(task => !task.completed);
    }

    if (this.filter === 'completed') {
      return this.tasks.filter(task => task.completed);
    }

    return this.tasks;
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  addTask(): void {
    const title = this.newTask.trim();

    if (!title) {
      return;
    }

    const task: Task = {
      id: Date.now(),
      title,
      completed: false
    };

    this.tasks.unshift(task);
    this.newTask = '';
    this.saveTasks();
  }

  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.saveTasks();
  }

  removeTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.saveTasks();
  }

  changeFilter(filter: FilterType): void {
    this.filter = filter;
  }

  clearCompleted(): void {
    this.tasks = this.tasks.filter(task => !task.completed);
    this.saveTasks();
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}