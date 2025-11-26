import { Observable } from "rxjs";
import { CrearProducto, EditarProducto, EliminarProducto, Producto } from "../models/producto.model";

export abstract class ProductoRespository {
    abstract obtener() : Observable<Producto[]>
    abstract crear(producto : CrearProducto) : Observable<void>
    abstract editar(producto : EditarProducto) : Observable<void>
    abstract eliminar(producto : EliminarProducto) : Observable<void>
}