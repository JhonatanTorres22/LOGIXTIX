import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ui/auth-component').then((c) => c.AuthComponent)
  },
  {
    path: 'logout',
    loadComponent: () => import('./ui/logout/logout').then(c => c.Logout)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
