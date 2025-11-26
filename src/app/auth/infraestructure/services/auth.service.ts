import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { AuthData, DataModulo, DecodedToken, LoginModel } from "../../domain/models/auth.model";
import { DataModuloRolDTO, LoginRequestDTO, LoginResponseDTO } from "../dto/auth.dto";
import { AuthMapper } from "../../domain/mappers/auth.mappers";

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private urlApi: string
    private urlListarRol: string
    private urlLogin: string
    constructor(
        private http: HttpClient
    ) {
        this.urlApi = environment.EndPoint,
            this.urlListarRol = '/api/usuario/ListarRoles?nombreUsuario='
        this.urlLogin = '/api/usuario/Autenticar'
    }

    obtenerRol = (usuario: string): Observable<DataModulo[]> => {
        return this.http.get<DataModuloRolDTO>(this.urlApi + this.urlListarRol + usuario)
            .pipe(map(api => api.data.map(AuthMapper.toDomain)))
    }
    login(model: LoginModel): Observable<AuthData> {
        const dto: LoginRequestDTO = AuthMapper.toDTO(model);
        return this.http.post<LoginResponseDTO>(this.urlApi + this.urlLogin, dto)
            .pipe(
                map(response => {
                    if (response.isSuccess) {
                        const authData = AuthMapper.fromResponse(response);

                        // Guardar token original
                        localStorage.setItem('token', authData.token);

                        // Decodificar JWT y guardar decodificado
                        const decoded = AuthMapper.decodeToken(authData.token);
                        authData.decoded = decoded;
                        localStorage.setItem('decodedToken', JSON.stringify(decoded));

                        return authData;
                    } else {
                        throw new Error(response.message || 'Error de autenticación');
                    }
                })
            );
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    getUserData(): DecodedToken | null {
        const decoded = localStorage.getItem('decodedToken');
        return decoded ? JSON.parse(decoded) : null;
    }

}