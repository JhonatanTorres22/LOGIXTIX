import { Observable } from "rxjs";
import { SolicitudPedido } from "../models/solicitud-pedido.model";

export abstract class SolicitudPedidoRepository {
   abstract obtener(codigo: number) : Observable<SolicitudPedido[]>
}