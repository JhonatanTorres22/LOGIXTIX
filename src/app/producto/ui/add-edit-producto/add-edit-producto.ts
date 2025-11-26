import { Component, inject } from '@angular/core';
import { ProductoSignal } from '../../domain/signals/producto.signal';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/demo/services/alert.service';
import { ProductoRespository } from '../../domain/repository/producto.repository';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { CrearProducto, EditarProducto } from '../../domain/models/producto.model';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { ProductoValidation } from '../../domain/validations/producto.validation';

@Component({
  selector: 'app-add-edit-producto',
  imports: [CommonModule, SharedModule, UiButtonComponent, UiInputComponent],
  templateUrl: './add-edit-producto.html',
  styleUrl: './add-edit-producto.scss'
})
export class AddEditProducto {
  signal = inject(ProductoSignal)
  productoSelect = this.signal.productoSelect
  formProducto: FormGroup;

  expRegNombreModeloDescripcion = this.validation.expRegNombreModeloDescripcion
  expRegUnidad = this.validation.expRegUnidad
  expRegPrecio = this.validation.expRegPrecio

  maxLengthNombre = this.validation.maxLengthNombre
  maxLengthModelo = this.validation.maxLengthModelo
  maxLengthDescripcion = this.validation.maxLengthDescripcion
  maxLengthUnidad = this.validation.maxLengthUnidad
  maxLengthPrecio = this.validation.maxLengthPrecio

  minLengthNombre = this.validation.minLengthNombre
  minLengthModelo = this.validation.minLengthModelo
  minLengthDescripcion = this.validation.minLengthDecripcion
  minLengthUnidad = this.validation.minLengthUnidad
  minLengthPrecio = this.validation.minLengthPrecio

  expLockNombreModeloDescripcion = this.validation.expRegLockNombreModeloDescripcion
  expLockUnidad = this.validation.expRegLockUnidad
  expLockPrecio = this.validation.expRegLockPrecio

  constructor(
    private validation : ProductoValidation,
    private alert: AlertService,
    private repository: ProductoRespository,
    private modal: UiModalService,
  ) {
    this.formProducto = new FormGroup({
      nombre: new FormControl('', [Validators.required, Validators.pattern(this.expRegNombreModeloDescripcion), Validators.maxLength(this.maxLengthNombre), Validators.minLength(this.minLengthNombre)]),
      modelo: new FormControl('', [Validators.required, Validators.pattern(this.expRegNombreModeloDescripcion), Validators.maxLength(this.maxLengthModelo), Validators.minLength(this.minLengthModelo)]),
      descripcion: new FormControl('', [Validators.required, Validators.pattern(this.expRegNombreModeloDescripcion), Validators.maxLength(this.maxLengthDescripcion), Validators.minLength(this.minLengthDescripcion)]),
      unidad: new FormControl('', [Validators.required, Validators.pattern(this.expRegUnidad), Validators.maxLength(this.maxLengthUnidad), Validators.minLength(this.minLengthUnidad)]),
      precio: new FormControl('', [Validators.required, Validators.pattern(this.expRegPrecio), Validators.maxLength(this.maxLengthPrecio), Validators.minLength(this.minLengthPrecio)])
    })
  }

  ngOnInit(): void {
    this.productoSelect().id !== 0 ? this.patchValue() : ''
  }

  onSubmit = () => {
    const accion: 'Editar' | 'Crear' = this.productoSelect().id == 0 ? 'Crear' : 'Editar'
    if (this.formProducto.invalid) { return }

    this.alert.sweetAlert('question', '¿Confirmar?', `¿Está seguro que desea ${accion}?`)
      .then(isConfirm => {
        if (!isConfirm) { return }
        switch (accion) {
          case 'Crear': {
            const newProducto: CrearProducto = {
              nombreProducto: this.formProducto.value.nombre,
              modeloProducto: this.formProducto.value.modelo,
              descripcionProducto: this.formProducto.value.descripcion,
              unidad: this.formProducto.value.unidad,
              precioReferencial: this.formProducto.value.precio
            }
            this.insertar(newProducto)

          }; break;

          case 'Editar': {
            const editProveedor: EditarProducto = {
              nombreProducto: this.formProducto.value.nombre,
              modeloProducto: this.formProducto.value.modelo,
              descripcionProducto: this.formProducto.value.descripcion,
              precioReferencial: this.formProducto.value.precio,
              unidad: this.formProducto.value.unidad,
              id: this.productoSelect().id
            }
            this.editar(editProveedor)

          }
        }
      })

  }

  insertar = (newProveedor: CrearProducto) => {
    this.repository.crear(newProveedor).subscribe({
      next: () => {
        this.alert.showAlert('Proveedor creado correctamente', 'success')
        this.modal.getRefModal().close('Add');
      },
      error: () => {
        this.alert.showAlert('Error en crea el proveedor')
      }
    })
  }

  editar = (editProveedor: EditarProducto) => {
    this.repository.editar(editProveedor).subscribe({
      next: () => {
        this.alert.showAlert('Proveedor editado correctamente', 'success')
        this.modal.getRefModal().close('Add');
      },
      error: () => {
        this.alert.showAlert('Error al editar el proveedor', 'error')
      }
    })
  }

  patchValue = () => {
    this.formProducto.patchValue({
      nombre: this.productoSelect().nombreProducto,
      modelo: this.productoSelect().modeloProducto,
      descripcion: this.productoSelect().descripcionProducto,
      unidad: this.productoSelect().unidad,
      precio: this.productoSelect().precioReferencial
    })
  }
}
