import { Component, inject, OnInit } from '@angular/core';
import { GipeoSignal } from '../../domain/signals/gipeo.signal';
import { SolicitudPedidoSignal } from '../../domain/signals/solicitud-pedido.signal';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/demo/shared/shared.module';

@Component({
  selector: 'app-detail-subtarea',
  imports: [CommonModule, SharedModule],
  templateUrl: './detail-subtarea.html',
  styleUrl: './detail-subtarea.scss'
})
export class DetailSubtarea implements OnInit {
  subtareaSignal = inject(GipeoSignal)
  selectSubTarea = this.subtareaSignal.selectSubTarea
  solicitudSignal = inject(SolicitudPedidoSignal)
  listSolicitud = this.solicitudSignal.listSolicitud
  presupuestoProgramado : number = 0
  ngOnInit(): void {
    this.presupuestoProgramado =  this.selectSubTarea().rh + this.selectSubTarea().rmf + this.selectSubTarea().inv + this.selectSubTarea().impr
  }
}
