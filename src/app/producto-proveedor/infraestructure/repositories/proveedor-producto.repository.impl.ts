import { inject, Injectable } from "@angular/core";
import { ProveedorProductoService } from "../services/proveedor-producto.service";
import { ProveedorProductoRepository } from "../../domain/repositories/proveedor-producto.repository";
import { Observable } from "rxjs";
import { ProveedorProducto } from "../../domain/models/proveedor-producto.model";

@Injectable({
    providedIn : 'root'
})
export class ProveedorProductoRepositoryImpl implements ProveedorProductoRepository {
    service = inject(ProveedorProductoService)

    obtener(): Observable<ProveedorProducto[]> {
        return this.service.obtener()
    }
    
}