import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
       {
      path: '',
      loadComponent: () => import('./ui/solicitud-compra-component').then((c) => c.SolicitudCompraComponent)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SolicitudCompraRoutingModule { }
