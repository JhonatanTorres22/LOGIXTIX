import { Component, OnInit, ViewChild } from '@angular/core';
import { ListProducto } from './list-producto/list-producto';


@Component({
  selector: 'app-producto-component',
  imports: [ListProducto],
  templateUrl: './producto-component.html',
  styleUrl: './producto-component.scss'
})
export class ProductoComponent  {


}
