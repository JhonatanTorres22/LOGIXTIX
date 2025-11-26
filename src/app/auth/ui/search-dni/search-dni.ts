import { Component, inject } from '@angular/core';
import { AuthSignal } from '../../domain/signal/auth.signal';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthValidations } from '../../domain/validations/auth.validations';
import { UiInputtComponent } from 'src/app/core/components/ui-inputt/ui-inputt.component';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { AlertService } from 'src/app/demo/services/alert.service';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';

@Component({
  selector: 'app-search-dni',
  imports: [SharedModule, UiButtonComponent, UiInputtComponent],
  templateUrl: './search-dni.html',
  styleUrl: './search-dni.scss'
})
export class SearchDni {
  private signal = inject(AuthSignal)
  step = this.signal.step
  dni = this.signal.dni
  listaModulo = this.signal.listaModulo

  validatorUsername = this.authValidations.validatorUsername;
  messageErrorLogin = '';
  formLogin: FormGroup;
  constructor(
    private alert : AlertService,
    private repository : AuthRepository,
    private authValidations : AuthValidations
  ) {
    this.formLogin = new FormGroup({
      userName: new FormControl('', [
        Validators.required,
        Validators.maxLength(this.validatorUsername.maxLength),
        Validators.minLength(this.validatorUsername.minLength),
        Validators.pattern(this.validatorUsername.expReg)
      ]),
    })
  }


  obtenerRol = (usuario : string) => {
    console.log(usuario);
    
    this.repository.obtener(usuario).subscribe({
      next : (data) => {
        console.log(data);
        
        this.alert.showAlert('Listando los roles', 'success')
        this.dni.set(usuario)
        this.step.set('roles')
        this.listaModulo.set(data)
      },
      error : (e) => {
        console.log(e);
        
        this.alert.showAlert('Hubo un error al listar los roles', 'error')
      }
    })
  }


}
