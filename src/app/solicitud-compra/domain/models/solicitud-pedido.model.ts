export interface DataSolicitudPedido {
  data: SolicitudPedido[]
  isSuccess: boolean
  message: string
  errors: any
}

export interface SolicitudPedido {
  idSolicitudPedido: number
  tipoGasto: string
  idSubTarea: number
  areaResponsable: string
  codigoPlanDeTrabajo: string
  presupuestoProgramado: number
  total: number
  detalle: DetalleSolicitud[]
}

export interface DetalleSolicitud {
  idSolicitudPedidoDetalle: number
  idProveedorProducto: number
  cantidad: number
  unidadMedida: string
  descripcionDelBien: string
  precioUnitario: number
  precioTotal: number
}