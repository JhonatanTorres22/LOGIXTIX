import { inject, Injectable } from "@angular/core";
import { SolicitudPedidoRepository } from "../../domain/repository/solicitud-pedido.repository";
import { SolicitudPedidoService } from "../services/solicitud-pedido.service";
import { Observable } from "rxjs";
import { SolicitudPedido } from "../../domain/models/solicitud-pedido.model";

@Injectable({
    providedIn : 'root'
})

export class SolicitudPedidoRepositoryImpl implements SolicitudPedidoRepository {
    service = inject(SolicitudPedidoService)

    obtener(codigo: number): Observable<SolicitudPedido[]> {
        return this.service.obtener(codigo)
    }
}