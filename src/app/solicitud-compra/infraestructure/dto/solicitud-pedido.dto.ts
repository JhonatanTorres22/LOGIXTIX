export interface DataSolicitudPedidoDTO {
  data: SolicitudPedidoDTO[]
  isSuccess: boolean
  message: string
  errors: any
}

export interface SolicitudPedidoDTO {
  codigoSolicitudPedido: number
  tipoGasto: string
  codigoSubTarea: number
  areaResponsable: string
  codigoPlanDeTrabajo: string
  presupuestoProgramado: number
  total: number
  detalle: DetalleSolicitudDTO[]
}

export interface DetalleSolicitudDTO {
  codigoSolicitudPedidoDetalle: number
  codigoProveedorProducto: number
  cantidad: number
  unidadMedida: string
  descripcionDelBien: string
  precioUnitario: number
  precioTotal: number
}