import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { ProveedorProducto } from "../../domain/models/proveedor-producto.model";
import { DataProveedorDTO } from "src/app/proveedor/infraestructure/dto/proveedor.dto";
import { DataProveedorProductoDTO } from "../dto/proveedor-producto.dto";
import { ProveedorProductoMapper } from "../../domain/mappers/proveedor-producto.mapper";

@Injectable({
    providedIn : 'root'
})

export class ProveedorProductoService {
    private urlApi : string = environment.EndPoint
    private urlListar : string = '/api/ProveedorProducto/Listar'

    constructor(
        private http : HttpClient
    ){}

    obtener = (): Observable<ProveedorProducto[]> => {
        return this.http.get<DataProveedorProductoDTO>(this.urlApi + this.urlListar)
        .pipe(map(api => api.data.map(ProveedorProductoMapper.toDomain)))
    }
}