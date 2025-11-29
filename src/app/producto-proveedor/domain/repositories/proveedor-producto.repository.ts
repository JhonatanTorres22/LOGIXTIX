import { Observable } from "rxjs";
import { ProveedorProducto } from "../models/proveedor-producto.model";

export abstract class ProveedorProductoRepository {
    abstract obtener() : Observable<ProveedorProducto[]>
}