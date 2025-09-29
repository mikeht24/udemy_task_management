import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input() task: any;
  @Output() taskCompleted = new EventEmitter<string>();

  completeTask() {
    this.taskCompleted.emit(this.task.id);
  }
}
