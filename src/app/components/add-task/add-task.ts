import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Taskservice } from '../../services/taskservice';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  taskName: string = '';
  taskDescription: string = '';

  constructor(private taskService: Taskservice) {}

  addTask() {
    this.taskService.addTask(this.taskName, this.taskDescription);
    console.log("Task created: ", this.taskName);
    this.taskName = '';
    this.taskDescription = '';
  }
}
