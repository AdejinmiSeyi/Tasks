import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TaskModel } from '../models/taskmodel';
import { BehaviorSubject } from 'rxjs';
import { Observable } from 'rxjs';

export interface Task{
  id: number;
  name: string;
  description?: string;
}

@Injectable({
  providedIn: 'root',
})
export class TaskApi {
  http = inject(HttpClient)

  taskSubject = new BehaviorSubject<TaskModel[]>([]);
  task$ = this.taskSubject.asObservable();
  apiUrl = 'http://localhost:3000/tasks';

  private tasks: Task[] = [];
  private nextId = 1;

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(name: string, description?: string){
    const newTask: Task = {
      id: this.nextId++,
      name,
      description
    };
    this.tasks.push(newTask)
  }

  // getTaskById(id: number): Task | undefined {
  //   return this.tasks.find(task => task.id === id);
  // }

  getTaskById(id: number): Observable<TaskModel> {
  return this.http.get<TaskModel>(`${this.apiUrl}/${id}`);
  }


  getAllTask () {
    return this.http.get<TaskModel[]>(this.apiUrl).subscribe({
      next: (data) => this.taskSubject.next(data),
    });
    
  }

}
