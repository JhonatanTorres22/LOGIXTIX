import { Component, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { AlertService } from 'src/app/demo/services/alert.service';
import { ProductoRespository } from '../../domain/repository/producto.repository';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { EliminarProducto, Producto } from '../../domain/models/producto.model';
import { ProductoSignal } from '../../domain/signals/producto.signal';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { AddEditProducto } from '../add-edit-producto/add-edit-producto';

@Component({
  selector: 'app-list-producto',
  imports: [SharedModule, UiLoadingProgressBarComponent, UiButtonComponent, AddEditProducto],
  templateUrl: './list-producto.html',
  styleUrl: './list-producto.scss'
})
export class ListProducto implements OnInit {
  signal = inject(ProductoSignal)
  productoList = this.signal.productoList
  productoSelect = this.signal.productoSelect
  prodcutoDefault = this.signal.productoDefault
  productos: Producto[] = []
  loading: boolean = true

  dataSource = new MatTableDataSource(this.productos);
  displayedColumns: string[] = ['nombre', 'modelo', 'descripcion', 'unidad','precio' , 'accion'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;


  constructor(
    private repository: ProductoRespository,
    private alert: AlertService,
    private modal: UiModalService
  ) { }
  ngOnInit(): void {
    this.obtener()
  }

  obtener = () => {
    this.repository.obtener().subscribe({
      next: (data) => {
        this.productoList.set(data)
        this.dataSource.data = this.productoList()
        this.alert.showAlert('Listando los productos', 'success')
        this.loading = false
      },
      error: () => {
        this.alert.showAlert('Error al listar los productos')
        this.loading = false
      }
    })
  }
    addEditProducto = (template: TemplateRef<any>, producto : Producto) => {
    this.productoSelect.set(producto)
    console.log(producto);
    
    this.modal.openTemplate({
      template,
      titulo : this.productoSelect().id == 0 ? 'Crear' : 'Editar'
    }).afterClosed().subscribe(response => {
      if (response == 'cancelar') {
        console.log(response);
        return
      }
      this.obtener()
      });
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

    eliminarConfirm = (proveedor : Producto) => {
      this.loading = true;
      this.alert.sweetAlert('question', '¿Confirmar?', '¿Está seguro que desea eliminar?').
      then(isconfirm => {
        if(!isconfirm){this.loading = false;return}
        const eliminar : EliminarProducto = {
          id : proveedor.id
        }
        this.eliminar(eliminar)
      })
    }
  
    eliminar = (eliminar : EliminarProducto) => {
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
