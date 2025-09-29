import { Component, Input } from '@angular/core';
import { DUMMY_TASKS } from './dummy-tasks';
import { TaskComponent } from './task/task.component';
import { TaskInputComponent } from './task-input/task-input.component';

interface Task {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate?: string;
}

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, TaskInputComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input() userId?: string;

  private tasks: Task[] = [...DUMMY_TASKS];
  isTaskDialogOpen = false;

  get tasksForUser(): Task[] {
    if (!this.userId) {
      return [];
    }

    return this.tasks.filter((task) => task.userId === this.userId);
  }

  openTaskDialog() {
    if (!this.userId) {
      return;
    }
    this.isTaskDialogOpen = true;
  }

  closeTaskDialog() {
    this.isTaskDialogOpen = false;
  }

  onAddTask(taskData: { title: string; summary: string; dueDate?: string }) {
    if (!this.userId) {
      return;
    }

    const newTask: Task = {
      id: this.generateTaskId(),
      userId: this.userId,
      title: taskData.title,
      summary: taskData.summary,
      ...(taskData.dueDate ? { dueDate: taskData.dueDate } : {}),
    };

    this.tasks = [...this.tasks, newTask];
    this.closeTaskDialog();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  private generateTaskId() {
    return `t-${Math.random().toString(36).slice(2, 9)}`;
  }
}
