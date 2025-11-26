import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { AuthValidations } from '../../domain/validations/auth.validations';
import { UiInputtComponent } from 'src/app/core/components/ui-inputt/ui-inputt.component';
import { LoginModel } from '../../domain/models/auth.model';
import { AuthSignal } from '../../domain/signal/auth.signal';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { AlertService } from 'src/app/demo/services/alert.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [SharedModule,ReactiveFormsModule, FormsModule, UiInputtComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  signal = inject(AuthSignal)
  dni = this.signal.dni
  rol = this.signal.rol
messageErrorLogin = '';
  formLogin: FormGroup;
   validatorPassword = this.authValidations.validatorPassword;
  constructor(
    private router: Router,
    private repository : AuthRepository,
    private alert : AlertService,
    private authValidations : AuthValidations
  ){
     this.formLogin = new FormGroup({
      password: new FormControl('', [
        Validators.required,
        Validators.maxLength(this.validatorPassword.maxLength),
        Validators.minLength(this.validatorPassword.minLength),
        Validators.pattern('')
      ]),
    })
  }

  iniciarSesion = () => {
    let login : LoginModel = {
      password: this.formLogin.value.password,
      role: this.rol(),
      username: this.dni()
    }
    this.repository.login(login).subscribe({
      next :() => {
        this.alert.sweetAlert('success', '¡Bienvenido!', 'Gracias por iniciar sesion el logistix')
        this.obtenerMenu()
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 100);
      },
      error : () => {
        this.alert.showAlert('Hubi un error en las credenciales', 'error')
      }
    })
  }

  obtenerMenu = () => {
    this.repository.obtenerMenu().subscribe({
      next : (data) => {
        this.alert.showAlert('Listando los menus correctamente', 'success')
      },
      error : () => {
        this.alert.showAlert('Hubo un error al listar los menús','error')
      }
    })
  }
}
