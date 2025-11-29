import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiButtonComponent } from "src/app/core/components/ui-button/ui-button.component";
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { GipeoRepository } from '../../domain/repository/gipeo.repository';
import { AlertService } from 'src/app/demo/services/alert.service';
import { GipeoSignal } from '../../domain/signals/gipeo.signal';
import { UiSelectComponent } from 'src/app/core/components/ui-select/ui-select.component';
import { IniciaSesionGipeo } from '../../domain/models/gipeo.model';
import { GipeoValidation } from '../../domain/validators/gipeo.validator';
import { CommonModule } from '@angular/common';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';

@Component({
  selector: 'app-auth-gipeo',
  imports: [SharedModule, UiButtonComponent, UiInputComponent, UiSelectComponent, CommonModule, UiLoadingProgressBarComponent],
  templateUrl: './auth-gipeo.html',
  styleUrl: './auth-gipeo.scss'
})
export class AuthGipeo implements OnInit {
  repository = inject(GipeoRepository)
  signal = inject(GipeoSignal)
  validators = inject(GipeoValidation)

  searchSubtarea = this.signal.searchSubtarea
  listRol = this.signal.listRol
  listIndicador = this.signal.listIndicador
  formGipeo: FormGroup

  loading: boolean = true
  expRegDni = this.validators.expRegDni
  maxLengthDni = this.validators.maxLengthDni
  minLengthDni = this.validators.minLengthDni
  expRegLockDni = this.validators.expRegLockDni

  maxLengthPassword = this.validators.maxLengthPassword
  minLengthPassword = this.validators.minLengthPassword


  constructor(
    private alert: AlertService,
    private modal: UiModalService,
  ) {
    this.formGipeo = new FormGroup({
      userName: new FormControl('88888888', [Validators.required, Validators.pattern(this.expRegDni), Validators.maxLength(this.maxLengthDni), Validators.minLength(this.minLengthDni)]),
      password: new FormControl('14789632', [Validators.required, Validators.maxLength(this.maxLengthPassword), Validators.minLength(this.minLengthPassword)]),
      rol: new FormControl('', [Validators.required])
    })
  }

  ngOnInit(): void {
    this.obtenerRol()
  }
  obtenerRol = () => {
    this.repository.obtenerRol().subscribe({
      next: (data) => {
        this.listRol.set(data)
        this.alert.showAlert('Listando los roles', 'success')
        this.loading = false

      },
      error: () => {
        this.alert.showAlert('Error al listar los roles', 'error')
        this.loading = false
      }
    })
  }

  iniciarSesion = () => {
    this.loading = true
    let iniciarSesion: IniciaSesionGipeo = {
      password: this.formGipeo.value.password,
      rol: this.formGipeo.value.rol.text,
      userName: this.formGipeo.value.userName,
      idIndicador: this.searchSubtarea().id
    }

    this.repository.authGipeo(iniciarSesion).subscribe({
      next: (data) => {
        this.listIndicador.set(data.data)
        this.alert.showAlert('Sesión iniciada correctamente en GIPEO', 'success')
        this.modal.getRefModal().close('Add');
        const { idIndicador, ...resto } = iniciarSesion;
        localStorage.setItem('gipeoSession', JSON.stringify(resto));
        this.loading = false
      },
      error: () => {
        this.alert.showAlert('Error al iniciar sesión')
        this.loading = false
      }
    })
  }
}
