import { DetalleSolicitudDTO, SolicitudPedidoDTO } from "../../infraestructure/dto/solicitud-pedido.dto";
import { DetalleSolicitud, SolicitudPedido } from "../models/solicitud-pedido.model";

export class SolicitudPedidoMapper {
    static toDomain(param: SolicitudPedidoDTO): SolicitudPedido {
        return {
            idSolicitudPedido: param.codigoSolicitudPedido,
            idSubTarea: param.codigoSubTarea,
            codigoPlanDeTrabajo: param.codigoPlanDeTrabajo,
            areaResponsable: param.areaResponsable,
            presupuestoProgramado: param.presupuestoProgramado,
            tipoGasto: param.tipoGasto,
            total: param.total,
            detalle: param.detalle.map(d => SolicitudPedidoMapper.detalleToDomain(d))
        }
    }
    
    static detalleToDomain(param: DetalleSolicitudDTO): DetalleSolicitud {
        return {
            idSolicitudPedidoDetalle: param.codigoSolicitudPedidoDetalle,
            idProveedorProducto: param.codigoProveedorProducto,
            cantidad: param.cantidad,
            unidadMedida: param.unidadMedida,
            descripcionDelBien: param.descripcionDelBien,
            precioUnitario: param.precioUnitario,
            precioTotal: param.precioTotal
        };
    }
}