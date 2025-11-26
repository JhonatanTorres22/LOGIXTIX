import { Observable } from "rxjs";
import { AuthData, DataModulo, LoginModel } from "../models/auth.model";
import { NavigationItem } from "src/app/@theme/types/navigation";

export abstract class AuthRepository {
    abstract obtener(usuario : string) : Observable<DataModulo[]>
    abstract  login(model: LoginModel): Observable<AuthData>
    abstract obtenerMenu () : Observable<NavigationItem[]>
}