import { ProveedorProductoDTO } from "../../infraestructure/dto/proveedor-producto.dto";
import { ProveedorProducto } from "../models/proveedor-producto.model";


export class ProveedorProductoMapper {
    static toDomain (param : ProveedorProductoDTO) : ProveedorProducto {
        return {
            idProducto: param.codigoProducto,
            idProveedor : param.codigoProveedor,
            nombreProducto : param.nombreProducto,
            nombreProveedor : param.nombreProveedor,
            precio : param.precioReferencial
        }
    } 
}