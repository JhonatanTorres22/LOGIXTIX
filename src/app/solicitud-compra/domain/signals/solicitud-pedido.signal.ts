import { Injectable, signal } from "@angular/core";
import { SolicitudPedido } from "../models/solicitud-pedido.model";
import { ProveedorProducto } from "src/app/producto-proveedor/domain/models/proveedor-producto.model";

@Injectable({
    providedIn : 'root'
})

export class SolicitudPedidoSignal {
    listSolicitudDefault : SolicitudPedido[] = []
    listSolicitud = signal(this.listSolicitudDefault)


}