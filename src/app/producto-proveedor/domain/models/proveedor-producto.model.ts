export class ProveedorProducto{
    constructor(
        public idProveedor : number,
        public nombreProveedor : string,
        public nombreProducto : string,
        public idProducto : number,
        public precio : number,
        public unidad? : number,
        public cantidad? : number,
        public precioTotal? : number
    ){}
}
