import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Taskdetail } from './components/taskdetail/taskdetail';
import { Tasks } from './components/task/task';
import { Home } from './components/home/home';
import { AddTask } from './components/add-task/add-task';

export const routes: Routes = [
    {path: '',component: Home },
    {path: 'task', component: Tasks },
    {path: 'task/:id', component: Taskdetail},
    {path: 'add-task', component: AddTask}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
