import { Component, inject } from '@angular/core';
import { AuthSignal } from '../domain/signal/auth.signal';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { SearchDni } from './search-dni/search-dni';
import { SelectRol } from './select-rol/select-rol';
import { UiInputComponent } from 'src/app/core/components/ui-input/ui-input.component';
import { Login } from './login/login';

@Component({
  selector: 'app-auth-component',
  imports: [SharedModule,SearchDni, SelectRol,Login],
  templateUrl: './auth-component.html',
  styleUrl: './auth-component.scss'
})
export class AuthComponent {
  authSignal = inject(AuthSignal)
  step = this.authSignal.step
  constructor(){}

 toggleTitle() {
    switch (this.step()) {
      case 'dni':
        return 'Bienvenido';
      case 'roles':
        return 'Seleccione su Rol';
      case 'login':
        return 'Iniciar Sesión';
      default:
        return '';
    }
  }

  // Texto dinámico del panel
  toggleText() {
    switch (this.step()) {
      case 'dni':
        return 'Ingrese su DNI para continuar';
      case 'roles':
        return 'Elija el rol con el que desea ingresar';
      case 'login':
        return 'Ingrese sus credenciales para continuar';
      default:
        return '';
    }
  }
}
