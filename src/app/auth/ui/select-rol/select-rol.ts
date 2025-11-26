import { Component, inject } from '@angular/core';
import { AuthSignal } from '../../domain/signal/auth.signal';
import { Modulo, Rol } from '../../domain/models/auth.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-select-rol',
  imports: [CommonModule],
  templateUrl: './select-rol.html',
  styleUrl: './select-rol.scss'
})
export class SelectRol {

  private signal = inject(AuthSignal)
  step = this.signal.step
  listaModulo = this.signal.listaModulo
  rol = this.signal.rol
  selectedModulo: Modulo | null = null;

  selectModulo(modulo: Modulo) {
    this.selectedModulo = modulo;
  }

  // Selecciona un rol
  seleccionarRol(rol: Rol) {
    this.rol.set(rol.nombre)
    this.step.set('login')
  }
}
