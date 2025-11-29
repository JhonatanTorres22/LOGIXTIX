// angular import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// project import
import { AdminComponent } from './demo/layout/admin';
import { EmptyComponent } from './demo/layout/empty/empty.component';
import { GuestComponent } from './demo/layout/front/guest.component';
import { AuthGuardChild } from './@theme/helpers/auth.guard';

//Type
import { Role } from './@theme/types/role';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    canActivateChild: [AuthGuardChild],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./demo/pages/dashboard/dashboard.module').then(m => m.DashboardModule),
      },
      {
        path: 'proveedor',
        loadChildren: () => import('./proveedor/proveedor-module').then(m => m.ProveedorModule)
      },
      {
        path: 'producto',
        loadChildren: () => import('./producto/producto-module').then(m => m.ProductoModule)
      },
      {
        path: 'solicitud-compra',
        loadChildren: () => import('./solicitud-compra/solicitud-compra-module').then(m => m.SolicitudCompraModule)
      }
    ]
  },
  {
    path: '',
    component: EmptyComponent,
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadChildren: () => import('./auth/auth-module').then((m) => m.AuthModule)
      },
    ]
  },
  {
    path: '**',
    loadComponent: () => import('./demo/pages/maintenance/error/error.component').then((c) => c.ErrorComponent)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
