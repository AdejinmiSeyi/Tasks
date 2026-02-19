import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskApi } from '../../services/taskservice';
import { TaskModel } from '../../models/taskmodel';


@Component({
  selector: 'app-taskdetail',
  standalone: true,
  imports: [],
  templateUrl: './taskdetail.html',
  styleUrl: './taskdetail.css',
})
export class Taskdetail {
  task?: TaskModel |undefined;

  constructor(private route: ActivatedRoute, private taskService: TaskApi) {}

  ngOnInit(){
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskService.getTaskById(id).subscribe((foundTask: TaskModel) => {
      this.task = foundTask;
    }); 

  }

}
