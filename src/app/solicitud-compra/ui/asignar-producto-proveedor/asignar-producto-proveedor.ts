import { SelectionModel } from '@angular/cdk/collections';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { AlertService } from 'src/app/demo/services/alert.service';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { ProveedorProducto } from 'src/app/producto-proveedor/domain/models/proveedor-producto.model';
import { ProveedorProductoRepository } from 'src/app/producto-proveedor/domain/repositories/proveedor-producto.repository';
import { ProveedorProductoSinal } from 'src/app/producto-proveedor/domain/signals/proveedor-producto.signal';

@Component({
  selector: 'app-asignar-producto-proveedor',
  imports: [CommonModule, SharedModule, UiLoadingProgressBarComponent, UiButtonComponent],
  templateUrl: './asignar-producto-proveedor.html',
  styleUrl: './asignar-producto-proveedor.scss'
})
export class AsignarProductoProveedor implements OnInit {
  repostory = inject(ProveedorProductoRepository)
  signal = inject(ProveedorProductoSinal)
  selectProveedroProducto = this.signal.selectProveedorProducto
  listProveedorProducto = this.signal.listProveedorProducto

  loading: boolean = true

  proveedorProducto: ProveedorProducto[] = []
  dataSource = new MatTableDataSource(this.proveedorProducto);
  displayedColumns: string[] = ['select', 'producto', 'proveedor', 'precio'];
  selection = new SelectionModel<ProveedorProducto>(true, []);
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  constructor(
    private alert: AlertService,
    private modal: UiModalService
  ) { }

  ngOnInit(): void {
    this.obtener()
  }

  obtener = () => {
    this.repostory.obtener().subscribe({
      next: (data) => {
        this.listProveedorProducto.set(data)
        this.dataSource.data = this.listProveedorProducto()
        this.alert.showAlert('Listando los proveedores con sus productos', 'success')
        this.preseleccionar();
        this.loading = false
      },
      error: () => {
        this.alert.showAlert('Error al listar los proveedores', 'error')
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

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  checkboxLabel(row?: ProveedorProducto): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.idProducto + 1}`;
  }

preseleccionar() {
  const prev = this.selectProveedroProducto();  // lo que ya estaba seleccionado

  this.selection.clear();

  this.dataSource.data.forEach(item => {
    const existe = prev.some(p =>
      p.idProducto === item.idProducto &&
      p.idProveedor === item.idProveedor
    );

    if (existe) {
      this.selection.select(item);
    }
  });
}




  asignarProductos() {
    const seleccionados = this.selection.selected;

    const detalles = seleccionados.map((item, index) => ({
      idSolicitudPedidoDetalle: index + 1,
      cantidad: 1,
      unidad: 'null',
      descripcionDelBien: 'null',
      precioUnitario: item.precio,
      precioTotal: item.precio * 1,
      idProducto: item.idProducto,
      idProveedor: item.idProveedor
    }));

    this.selectProveedroProducto.set(detalles);
    this.alert.showAlert('Productos asignados correctamente', 'success');
    this.modal.getRefModal().close('Asignar')
  }


}
