export interface ProveedorProductoDTO {
    codigoProveedor : number
    codigoProducto : number
    nombreProveedor: string,
    nombreProducto : string,
    precioReferencial : number
}

export interface DataProveedorProductoDTO {
    data:ProveedorProductoDTO[]
}