import { UiSelect } from "src/app/core/components/ui-select/ui-select.interface";
import { iniciarSesionGipeoDTO, RolGipeoDTO } from "../../infraestructure/dto/gipeo.dto";
import { IniciaSesionGipeo } from "../models/gipeo.model";

export class GipeoMapper {
    static toDomain (param : RolGipeoDTO) : UiSelect {
        return {
            text : param.descripcion,
            value: param.idPerfil,
            disabled : false
        }
    }

    static toApiAuth(param : IniciaSesionGipeo) : iniciarSesionGipeoDTO {
        return {
            codigoIndicadorActividadDePoa : param.idIndicador,
            contrasenia : param.password,
            nombreDeUsuario : param.userName,
            rol :param.rol
        }
    }
}