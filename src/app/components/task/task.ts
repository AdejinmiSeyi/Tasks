import { Component, inject, OnInit } from '@angular/core';
// import { Taskservice, Task } from '../../services/taskservice';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UppercaseTaskPipe } from '../../pipes/uppercase-task-pipe';
import { TaskModel } from '../../models/taskmodel';
import { TaskApi } from '../../task-api';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, RouterModule, UppercaseTaskPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Tasks implements OnInit{
  tasks: TaskModel[] = [];

  constructor(private taskApi: TaskApi) {}

  // taskservice = inject(Taskservice);

  // task$ = this.taskservice.task$;

  ngOnInit(): void {
    this.loadTasks();
    // this.tasks = this.taskService.getTasks();
  }

  loadTasks() {
    this.taskApi.getTasks().subscribe(data => {
      this.tasks = data.slice(0, 10);
    })
  }
}
