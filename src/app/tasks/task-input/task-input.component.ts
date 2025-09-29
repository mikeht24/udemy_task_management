import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

interface TaskFormValue {
  title: string;
  summary: string;
  dueDate?: string;
}

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-input.component.html',
  styleUrl: './task-input.component.css',
})
export class TaskInputComponent {
  @Output() addTask = new EventEmitter<TaskFormValue>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  summary = '';
  dueDate = '';

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.addTask.emit({
      title: this.title.trim(),
      summary: this.summary.trim(),
      dueDate: this.dueDate || undefined,
    });

    this.resetForm(form);
  }

  onCancel(form: NgForm) {
    this.resetForm(form);
    this.cancel.emit();
  }

  resetForm(form?: NgForm) {
    this.title = '';
    this.summary = '';
    this.dueDate = '';
    form?.resetForm();
  }
}
