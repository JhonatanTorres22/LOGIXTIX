import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { SolicitudPedido } from "../../domain/models/solicitud-pedido.model";
import { DataSolicitudPedidoDTO } from "../dto/solicitud-pedido.dto";
import { SolicitudPedidoMapper } from "../../domain/mapper/solicitud-pedido.mapper";

@Injectable({
    providedIn : 'root'
})

export class SolicitudPedidoService {
    private urlApi :string = environment.EndPoint
    private urlListarSolicitud : string = '/api/SolicitudCompra/ListarPorCodigoSubTarea/'

    http = inject(HttpClient)

    obtener = (codigo : number) : Observable<SolicitudPedido[]> => {
        return this.http.get<DataSolicitudPedidoDTO>(this.urlApi + this.urlListarSolicitud + codigo)
        .pipe(map(api => api.data.map(SolicitudPedidoMapper.toDomain)))
    }

}