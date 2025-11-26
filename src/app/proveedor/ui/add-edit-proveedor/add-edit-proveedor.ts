import { Component, inject, OnInit } from '@angular/core';
import { ProveedorSignal } from '../../domain/signals/proveedor.signal';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/demo/services/alert.service';
import { ProveedorRepository } from '../../domain/repositories/proveedor.repository';
import { CrearProveedor, EditarProveedor } from '../../domain/models/proveedor.model';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { ProveedorValidation } from '../../domain/validations/proveedor.validation';
import { Expression } from '@angular/compiler';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';

@Component({
  selector: 'app-add-edit-proveedor',
  imports: [CommonModule, SharedModule, UiButtonComponent, UiInputComponent],
  templateUrl: './add-edit-proveedor.html',
  styleUrl: './add-edit-proveedor.scss'
})
export class AddEditProveedor implements OnInit {
  signal = inject(ProveedorSignal)
  proveedorSelect = this.signal.proveedorSelect

  formProveedor: FormGroup;

  expRegNombre : RegExp = this.validation.expRegNombre
  maxLengthNombre : number = this.validation.maxLengthNombre
  minLengthNombre : number = this.validation.minLengthNombre
  expRegLockNombre : RegExp = this.validation.expRegLockInputNombre

  expRegRuc : RegExp = this.validation.expRegRuc
  maxLengthRuc : number = this.validation.maxLengthRuc
  minLength : number = this.validation.minLengthRuc
  expRegLockRuc: RegExp = this.validation.expRegLockRuc

  expRegDireccion : RegExp = this.validation.expRegDireccion
  maxLengthDireccion : number = this.validation.maxLengthDireccion
  minLengthDireccion : number = this.validation.minLengthDireccion
  expRegLockDir : RegExp = this.validation.expRegLockDireccion

  constructor(
    private validation : ProveedorValidation,
    private alert : AlertService,
    private repository : ProveedorRepository,
    private modal: UiModalService,
  ){
    this.formProveedor = new FormGroup({
      nombre : new FormControl('', [Validators.required, Validators.maxLength(this.maxLengthNombre), Validators.minLength(this.minLengthNombre), Validators.pattern(this.expRegNombre) ]),
      tipo : new FormControl('', [Validators.required]),
      ruc : new FormControl('', [Validators.required, Validators.maxLength(this.maxLengthRuc), Validators.minLength(this.minLength), Validators.pattern(this.expRegRuc)]),
      direccion : new FormControl('', [Validators.required, Validators.maxLength(this.maxLengthDireccion), Validators.minLength(this.minLengthDireccion), Validators.pattern(this.expRegDireccion)])
    })
  }
  ngOnInit(): void {
    this.proveedorSelect().id !== 0 ? this.patchValue() : ''
  }

  onSubmit = () => {
    const accion : 'Editar' | 'Crear' = this.proveedorSelect().id == 0 ? 'Crear' : 'Editar'
    if(this.formProveedor.invalid){return}

    this.alert.sweetAlert('question', '¿Confirmar?', `¿Está seguro que desea ${accion}?`)
    .then(isConfirm => {
      if(!isConfirm){return}
      switch(accion) {
        case 'Crear' : {
          const newProveedor : CrearProveedor = {
            direccion : this.formProveedor.value.direccion,
            nombre : this.formProveedor.value.nombre,
            ruc : this.formProveedor.value.ruc,
            tipo : this.formProveedor.value.tipo,
          }
          console.log(newProveedor);
          this.insertar(newProveedor)
          
        }; break;

        case 'Editar' : {
          const editProveedor : EditarProveedor = {
            direccion : this.formProveedor.value.direccion,
            nombre : this.formProveedor.value.nombre,
            ruc : this.formProveedor.value.ruc,
            tipo : this.formProveedor.value.tipo,
            id : this.proveedorSelect().id
          }
          console.log(editProveedor);
          this.editar(editProveedor)
          
        }
      }
    })
    
  }

  insertar = (newProveedor : CrearProveedor) => {
    this.repository.crear(newProveedor).subscribe({
      next : () => {
        this.alert.showAlert('Proveedor creado correctamente', 'success')
        this.modal.getRefModal().close('Add');
      },
      error : () => {
        this.alert.showAlert('Error en crea el proveedor')
      }
    })
  }

  editar = (editProveedor : EditarProveedor) => {
    this.repository.editar(editProveedor).subscribe({
      next : () => {
        this.alert.showAlert('Proveedor editado correctamente', 'success')
        this.modal.getRefModal().close('Add');
      },
      error : () => {
        this.alert.showAlert('Error al editar el proveedor', 'error')
      }
    })
  }

  patchValue = () => {
    this.formProveedor.patchValue({
      nombre : this.proveedorSelect().nombre,
      direccion : this.proveedorSelect().direccion,
      ruc : this.proveedorSelect().ruc.trim(),
      tipo : this.proveedorSelect().tipo
    })
  }
}
