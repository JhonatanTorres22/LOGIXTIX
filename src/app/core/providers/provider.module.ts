import { NgModule } from "@angular/core";
import { interceptorProviders } from "../interceptors/interceptor";
import { ProveedorRepository } from "src/app/proveedor/domain/repositories/proveedor.repository";
import { ProveedorRepositoryImpl } from "src/app/proveedor/infraestructure/repository/proveedor.repository.impl";
import { AuthRepository } from "src/app/auth/domain/repositories/auth.repository";
import { AuthRepositoryImpl } from "src/app/auth/infraestructure/repositories/auth.repository.impl";
import { EvaluacionRepository } from "src/app/proveedor/domain/repositories/evaluacion.repository";
import { EvaluacionRepositoryImpl } from "src/app/proveedor/infraestructure/repository/evaluacion.repository.imp";
import { ProductoRespository } from "src/app/producto/domain/repository/producto.repository";
import { ProductoRepositoryImpl } from "src/app/producto/infraestructure/repository/producto.repository.impl";
import { GipeoRepository } from "src/app/solicitud-compra/domain/repository/gipeo.repository";
import { GipeoRepositoryImpl } from "src/app/solicitud-compra/infraestructure/repository/gipeo.repository.impl";
import { SolicitudPedidoRepository } from "src/app/solicitud-compra/domain/repository/solicitud-pedido.repository";
import { SolicitudPedidoRepositoryImpl } from "src/app/solicitud-compra/infraestructure/repository/solicitud-pedido.repository.impl";
import { ProveedorProductoRepository } from "src/app/producto-proveedor/domain/repositories/proveedor-producto.repository";
import { ProveedorProductoRepositoryImpl } from "src/app/producto-proveedor/infraestructure/repositories/proveedor-producto.repository.impl";

@NgModule({
    exports: [ ],
    imports: [],
    providers: [
        interceptorProviders, 
        [
            {provide : ProveedorRepository, useClass : ProveedorRepositoryImpl},
            {provide : AuthRepository, useClass : AuthRepositoryImpl},
            {provide : EvaluacionRepository, useClass : EvaluacionRepositoryImpl},
            {provide : ProductoRespository, useClass : ProductoRepositoryImpl},
            {provide : GipeoRepository, useClass : GipeoRepositoryImpl},
            {provide : SolicitudPedidoRepository, useClass : SolicitudPedidoRepositoryImpl},
            {provide : ProveedorProductoRepository, useClass : ProveedorProductoRepositoryImpl}
           
        ]
    ]
})

export class ProvidersModule {}