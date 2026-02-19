import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskModel } from './models/taskmodel';
import { tap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class TaskApi {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos'

  private localTasks: TaskModel[] = [];

  constructor(private http: HttpClient) {}

  // Get all tasks
  getTasks(): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.apiUrl).pipe(
      map(apiTasks => [...apiTasks.slice(0,10), ...this.localTasks])
    );
  }

  // Get one task by id
  getTaskById(id: number): Observable<TaskModel> {
    return this.http.get<TaskModel>(`${this.apiUrl}/${id}`);
  }

  // Post a new task
  addTask(task: TaskModel): Observable<TaskModel> {
    return this.http.post<TaskModel>(this.apiUrl, task).pipe(
      tap((newTask: TaskModel)=> this.localTasks.push(newTask))
    );
  }

  
}
