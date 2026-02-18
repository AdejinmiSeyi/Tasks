import { Component, inject, OnInit } from '@angular/core';
import { Taskservice, Task } from '../../services/taskservice';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UppercaseTaskPipe } from '../../pipes/uppercase-task-pipe';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [AsyncPipe, CommonModule, RouterModule, UppercaseTaskPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Tasks {
  tasks: Task[] = [];

  constructor(private taskService: Taskservice) {}

  // taskservice = inject(Taskservice);

  // task$ = this.taskservice.task$;

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }
}
