import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Taskservice, Task } from '../../services/taskservice';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-taskdetail',
  standalone: true,
  imports: [],
  templateUrl: './taskdetail.html',
  styleUrl: './taskdetail.css',
})
export class Taskdetail {
  task?: Task;

  constructor(private route: ActivatedRoute, private taskService: Taskservice) {}

  ngOnInit(){
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);
  }

}
