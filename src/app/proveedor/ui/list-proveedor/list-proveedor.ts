import { Component, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ProveedorRepository } from '../../domain/repositories/proveedor.repository';
import { ProveedorSignal } from '../../domain/signals/proveedor.signal';
import { MatTableDataSource } from '@angular/material/table';
import { EliminarProveedor, Proveedor } from '../../domain/models/proveedor.model';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { AlertService } from 'src/app/demo/services/alert.service';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { AddEditProveedor } from '../add-edit-proveedor/add-edit-proveedor';
import { ListCriterios } from '../list-criterios/list-criterios';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';

@Component({
  selector: 'app-list-proveedor',
  imports: [CommonModule, ListCriterios ,SharedModule,AddEditProveedor, UiLoadingProgressBarComponent, UiButtonComponent],
  templateUrl: './list-proveedor.html',
  styleUrl: './list-proveedor.scss'
})
export class ListProveedor implements OnInit {
  loading : boolean = true

  private signal = inject(ProveedorSignal)
  listProveedor = this.signal.proveedorList
  proveedorSelect = this.signal.proveedorSelect
  proveedorDefault = this.signal.proveedorDefault

  proveedores: Proveedor[] = []
  dataSource = new MatTableDataSource(this.proveedores);
  displayedColumns: string[] = ['nombre', 'ruc', 'direccion', 'tipo', 'accion'];

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  constructor(
    private alert : AlertService,
    private repository: ProveedorRepository,
    private modal : UiModalService
  ) { }

  ngOnInit(): void {
    this.obtener()
  }
  obtener = () => {
    this.repository.obtener().subscribe({
      next: (proveedor) => {
        this.listProveedor.set(proveedor)
        this.dataSource.data = this.listProveedor()
        this.alert.showAlert('Listando los proveedores', 'success')
        this.loading = false
      },
      error: () => {
        this.alert.showAlert('Hubo un error al listar los proveedores', 'error')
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

  addEditProveedor = (template: TemplateRef<any>, proveedor : Proveedor) => {
    this.proveedorSelect.set(proveedor)
    this.modal.openTemplate({
      template,
      titulo : this.proveedorSelect().id == 0 ? 'Crear' : 'Editar'
    }).afterClosed().subscribe(response => {
      if (response == 'cancelar') {
        console.log(response);
        return
      }
      this.obtener()
      });
  }

  openModalCriterio = (template: TemplateRef<any>, proveedor : Proveedor) => {
    this.proveedorSelect.set(proveedor)
    this.modal.openTemplate({
      template,
      titulo : 'Lista Criterios'
    }).afterClosed().subscribe(response => {
      if (response == 'cancelar') {
        console.log(response);
        return
      }
      });
  }

  eliminarConfirm = (proveedor : Proveedor) => {
    this.loading = true;
    this.alert.sweetAlert('question', '¿Confirmar?', '¿Está seguro que desea eliminar?').
    then(isconfirm => {
      if(!isconfirm){this.loading = false; return}
      const eliminar : EliminarProveedor = {
        id : proveedor.id
      }
      this.eliminar(eliminar)
    })
  }

  eliminar = (eliminar : EliminarProveedor) => {
    this.repository.eliminar(eliminar).subscribe({
      next : () => {
        this.alert.showAlert('Proveedor eliminado correctamente', 'success')
        this.loading = false;
        this.obtener()
      },
      error : () => {
        this.alert.showAlert('Hubo un error al eliminar el proveedor', 'error')
        this.loading = false;
      }
    })
  }
}
