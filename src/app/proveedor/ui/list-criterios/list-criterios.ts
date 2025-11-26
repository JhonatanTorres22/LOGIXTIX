import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { EvaluacionRepository } from '../../domain/repositories/evaluacion.repository';
import { AlertService } from 'src/app/demo/services/alert.service';
import { EvaluacionSignal } from '../../domain/signals/evaluacion.signal';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';
import { UiFile } from 'src/app/core/components/ui-file/ui-file';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { CrearEvaluacion } from '../../domain/models/evaluacion.model';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ProveedorSignal } from '../../domain/signals/proveedor.signal';

@Component({
  selector: 'app-list-criterios',
  imports: [CommonModule, SharedModule, UiLoadingProgressBarComponent, UiFile, UiButtonComponent, UiInputComponent],
  templateUrl: './list-criterios.html',
  styleUrl: './list-criterios.scss'
})
export class ListCriterios implements OnInit {
  signal = inject(EvaluacionSignal)
  proveedorSignal = inject(ProveedorSignal)
  listCriterio = this.signal.listEvaluacion
  proveedorSelect = this.proveedorSignal.proveedorSelect

  formEvaluacion: FormGroup;

  loading: boolean = true;

  constructor(
    private repository: EvaluacionRepository,
    private alert: AlertService
  ) {

    this.formEvaluacion = new FormGroup({
      criterios: new FormArray([])
    });

  }

  ngOnInit(): void {
    this.obtener()
  }

  get criteriosFormArray() {
    return this.formEvaluacion.get('criterios') as FormArray;
  }

  obtener = () => {
    this.repository.obtenerCriterio().subscribe({
      next: (data) => {
        this.listCriterio.set(data);
        this.alert.showAlert('Listando los criterios', 'success');

        // LIMPIAR
        this.criteriosFormArray.clear();

        // CREAR CONTROL POR CADA CRITERIO
        data.forEach(() => {
          this.criteriosFormArray.push(
            new FormGroup({
              observacion: new FormControl(''),
              documento: new FormControl(''),
              cumple: new FormControl(false)
            })
          );
        });

        this.loading = false;
      },
      error: () => {
        this.alert.showAlert('Hubo un error al listar los criterios', 'error')
        this.loading = false
      }
    })
  }

  onSubmit = () => {

  }
  crear = () => {
    const valores = this.formEvaluacion.value.criterios;

    let crear: CrearEvaluacion[] = this.listCriterio().map((c, i) => ({
      idProveedor: this.proveedorSelect().id,
      idCriterio: c.id,
      cumple: valores[i].cumple,
      observacion: valores[i].observacion,
      documento: valores[i].documento.name
    }));

    console.log(crear, 'crear');

    this.repository.crear(crear).subscribe({
      next : () => {
        this.alert.showAlert('Creado correctamente', 'success')
      },
      error : (error) => {
        console.log(error);
        
        this.alert.showAlert('Error al crear', 'error')
      }
    })

  }
}
