import { Component, effect, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { AlertService } from 'src/app/demo/services/alert.service';
import { SolicitudPedidoRepository } from '../../domain/repository/solicitud-pedido.repository';
import { SolicitudPedidoSignal } from '../../domain/signals/solicitud-pedido.signal';
import { CommonModule } from '@angular/common';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';
import { DetalleSolicitud, SolicitudPedido } from '../../domain/models/solicitud-pedido.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { SubTarea } from '../../domain/models/gipeo.model';
import { GipeoSignal } from '../../domain/signals/gipeo.signal';
import { DetailSubtarea } from '../detail-subtarea/detail-subtarea';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { UiCardNotItemsComponent } from 'src/app/core/components/ui-card-not-items/ui-card-not-items.component';
import { AsignarProductoProveedor } from '../asignar-producto-proveedor/asignar-producto-proveedor';
import { ProveedorProductoSinal } from 'src/app/producto-proveedor/domain/signals/proveedor-producto.signal';

@Component({
  selector: 'listar-solicitud-pedido',
  imports: [CommonModule, UiLoadingProgressBarComponent, SharedModule, DetailSubtarea, UiButtonComponent,
    AsignarProductoProveedor],
  templateUrl: './listar-solicitud-pedido.html',
  styleUrl: './listar-solicitud-pedido.scss'
})
export class ListarSolicitudPedido implements OnInit {
  repository = inject(SolicitudPedidoRepository)
  signal = inject(SolicitudPedidoSignal)
  listSolicitud = this.signal.listSolicitud

  signalGipeo = inject(GipeoSignal)
  selectSubTareaDefault = this.signalGipeo.selectSubTareaDefault
  selectSubTarea = this.signalGipeo.selectSubTarea

  signalProveedorProducto = inject(ProveedorProductoSinal)
  selectProveedorProducto = this.signalProveedorProducto.selectProveedorProducto
  loading: boolean = true

  solicitudes: DetalleSolicitud[] = []
  dataSource = new MatTableDataSource(this.solicitudes);
  displayedColumns: string[] = ['numero', 'cantidad', 'unidad', 'descripcion', 'precioUnitario', 'precioTotal'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  constructor(
    private alert: AlertService,
    private modal: UiModalService
  ) {
    effect(() => {
      if (this.selectProveedorProducto().length > 0) {
        this.dataSource.data = this.selectProveedorProducto();
      }
    })
  }

  ngOnInit(): void {
    this.obtener();
  }
  obtener = () => {
    this.repository.obtener(this.selectSubTarea().codigoSubTarea).subscribe({
      next: (data) => {
        this.listSolicitud.set(data)
        this.dataSource.data = this.listSolicitud()[0]?.detalle
        this.loading = false

        this.alert.showAlert('Listando correctamente la solicitud', 'success')
      },
      error: () => {
        this.alert.showAlert('Error al listar la solicitud', 'error')
        this.loading = false
      }
    })
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  volver = () => {
    this.selectSubTarea.set(this.selectSubTareaDefault)
  }

  openModalSelectProductoProveedor = (template: TemplateRef<any>) => {
    this.modal.openTemplate({
      template: template,
      titulo: 'Seleccionar Productos'
    }).afterClosed().subscribe(response => {
      if (response == 'cancelar') { return }
    })
  }

actualizarCantidad(item: any) {
  const lista = [...this.selectProveedorProducto()];

  // Buscar el item real
  const index = lista.findIndex(x =>
    x.idProducto === item.idProducto &&
    x.idProveedor === item.idProveedor
  );

  if (index === -1) return; // seguridad

  lista[index].precioTotal = lista[index].cantidad * lista[index].precioUnitario;

  // Emitir el cambio al signal
  this.selectProveedorProducto.set(lista);
}


}
