import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiInputComponent } from "src/app/core/components/ui-input/ui-input.component";
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { UiModalService } from 'src/app/core/components/ui-modal/ui-modal.service';
import { AuthGipeo } from '../auth-gipeo/auth-gipeo';
import { GipeoSignal } from '../../domain/signals/gipeo.signal';
import { ListIndicador } from "../list-indicador/list-indicador";
import { UiSelect } from 'src/app/core/components/ui-select/ui-select.interface';
import { UiSelectComponent } from "src/app/core/components/ui-select/ui-select.component";
import { GipeoValidation } from '../../domain/validators/gipeo.validator';
import { IniciaSesionGipeo } from '../../domain/models/gipeo.model';
import { GipeoRepository } from '../../domain/repository/gipeo.repository';
import { AlertService } from 'src/app/demo/services/alert.service';
import { CommonModule } from '@angular/common';
import { ListarSolicitudPedido } from '../listar-solicitud-pedido/listar-solicitud-pedido';
import { UiCardNotItemsComponent } from 'src/app/core/components/ui-card-not-items/ui-card-not-items.component';
import { UiLoadingProgressBarComponent } from 'src/app/core/components/ui-loading-progress-bar/ui-loading-progress-bar.component';

@Component({
  selector: 'app-search-subtarea',
  imports: [SharedModule, UiInputComponent, UiButtonComponent, AuthGipeo, UiLoadingProgressBarComponent,
    ListIndicador, UiSelectComponent, CommonModule, ListarSolicitudPedido,UiCardNotItemsComponent],
  templateUrl: './search-subtarea.html',
  styleUrl: './search-subtarea.scss'
})
export class SearchSubtarea implements OnInit {
  loading: boolean = true
  signal = inject(GipeoSignal)
  validators = inject(GipeoValidation)
  repository = inject(GipeoRepository)

  searchSubtarea = this.signal.searchSubtarea
  formSubTarea: FormGroup
  listIndicador = this.signal.listIndicador
  selectSubTarea = this.signal.selectSubTarea
  selectTipGasto: UiSelect[] = []
  mensajeSearch : string = 'Por favor seleccione el tipo de gasto y digite el código del Indicador de Actividad de POA'
  minLengthSubTarea = this.validators.minLengthSubTarea
  expRegSubTarea = this.validators.expRegSubTarea
  expLockSubTarea = this.validators.expRegLockSubTarea

  constructor(
    private alert: AlertService,
    private modal: UiModalService
  ) {
    this.formSubTarea = new FormGroup({
      tipoGasto: new FormControl('', [Validators.required]),
      codigo: new FormControl('', [Validators.required, Validators.pattern(this.expRegSubTarea), Validators.minLength(this.minLengthSubTarea)])
    })
  }

  ngOnInit(): void {
    this.loading = false
    this.selectTipGasto = [
      { disabled: false, text: 'GASTO OPERATIVO', value: 'GASTO OPERATIVO' },
    ]
  }

  openModalLoginGIPEO = (template: TemplateRef<any>) => {
    const session = localStorage.getItem('gipeoSession');
    const subTarea = {
      tipo: this.formSubTarea.get('tipoGasto')?.value,
      id: this.formSubTarea.get('codigo')?.value
    };

    this.searchSubtarea.set(subTarea);
    if (session) {
      const dataGipeo = JSON.parse(session);
      this.iniciarSesionConDatos(dataGipeo);
      return;
    }
    this.modal.openTemplate({
      template,
      titulo: 'INGRESAR A GIPEO'
    }).afterClosed().subscribe(response => {
      if (response === 'cancelar') return;
    });
  };

  iniciarSesionConDatos = (dataGipeo: IniciaSesionGipeo) => {
    this.loading = true;
    const iniciarSesion: IniciaSesionGipeo = {
      password: dataGipeo.password,
      rol: dataGipeo.rol,
      userName: dataGipeo.userName,
      idIndicador: this.searchSubtarea().id
    };
    this.repository.authGipeo(iniciarSesion).subscribe({
      next: (data) => {
        console.log(data);
        console.log(data.data.length);
        
        data.data.length == 0 ? this.mensajeSearch = `No se encontraron indicadores con el código de la subtarea ${iniciarSesion.idIndicador}` : this.mensajeSearch == ''
        this.listIndicador.set(data.data);
        console.log(this.listIndicador(), 'list indicador');
        this.loading = false;
      },
      error: () => {
        this.alert.showAlert('Error al iniciar sesión');
        this.loading = false;
      }
    });
  };
}
