import { Component } from '@angular/core';
import { SearchSubtarea } from "./search-subtarea/search-subtarea";
import { SharedModule } from 'src/app/demo/shared/shared.module';

@Component({
  selector: 'app-solicitud-compra-component',
  imports: [SearchSubtarea, SharedModule],
  templateUrl: './solicitud-compra-component.html',
  styleUrl: './solicitud-compra-component.scss'
})
export class SolicitudCompraComponent {

}
