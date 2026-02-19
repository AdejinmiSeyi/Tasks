import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { Taskservice } from '../../services/taskservice';
import { TaskModel } from '../../models/taskmodel';
import { TaskApi } from '../../task-api';
import { Router } from '@angular/router';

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

  constructor(private taskApi: TaskApi, private router:Router) {}

  addTask() {

    if (this.taskName.trim()) {
      const newTask: TaskModel = {
        id: 0,
        title: this.taskName,
        description: this.taskDescription
      };

      this.taskApi.addTask(newTask).subscribe(response => {
      console.log('Task added: ', response);
      
      // Save new task locally
      // this.taskApi.Tasks().subscribe(response=> {

        // Merge new task with existing list
       
      });
      this.taskName = '';
      this.taskDescription = '';
      this.router.navigate(['/task'])
    };

    // this.taskService.addTask(this.taskName, this.taskDescription);
    // console.log("Task created: ", this.taskName);
    // this.taskName = '';
    // this.taskDescription = '';
    }    
  }

