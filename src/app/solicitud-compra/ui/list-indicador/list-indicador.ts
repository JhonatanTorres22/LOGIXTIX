import { Component, effect, inject, OnInit } from '@angular/core';
import { NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { GipeoSignal } from '../../domain/signals/gipeo.signal';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { CommonModule } from '@angular/common';
import { IndicadorPoa, SubTarea, Tarea, TreeNode } from '../../domain/models/gipeo.model';
import { UiButtonComponent } from 'src/app/core/components/ui-button/ui-button.component';
import { ProveedorProductoSinal } from 'src/app/producto-proveedor/domain/signals/proveedor-producto.signal';

@Component({
  selector: 'app-list-indicador',
  imports: [SharedModule, CommonModule, UiButtonComponent],
  templateUrl: './list-indicador.html',
  styleUrls: ['./list-indicador.scss']
})
export class ListIndicador  {

  signal = inject(GipeoSignal);
  selectSubTarea = this.signal.selectSubTarea
  listIndicador = this.signal.listIndicador;

  signalProveedorProducto = inject(ProveedorProductoSinal)
  signalProveProdDefault = this.signalProveedorProducto.selectProveedorProducto

  treeControl = new NestedTreeControl<any>(node => node.children);
  dataSource = new MatTreeNestedDataSource<any>();

  hasChild = (_: number, node: any) =>
    !!node.children && node.children.length > 0;

  constructor() {

  effect(() => {
    const indicadores = this.listIndicador();

    if (!indicadores || indicadores.length === 0) return;

    const treeData = this.mapToTree(indicadores);
    this.dataSource.data = treeData;
    this.expandAll(treeData);
  });
  }

  expandAll(nodes: any[]) {
  nodes.forEach((node) => {
    this.treeControl.expand(node);
    if (node.children && node.children.length > 0) {
      this.expandAll(node.children);
    }
  });
}

  mapToTree(indicadores: IndicadorPoa[]) {
    if (!indicadores || indicadores.length === 0) return [];

    return indicadores[0].tfp.map(tarea => ({
      data: tarea,
      children: tarea.stfp.map(st => ({
        data: st
      }))
    }));
  }

  seleccionarSubTarea = (subtarea : SubTarea) => {
    this.selectSubTarea.set(subtarea)
    this.signalProveProdDefault.set([])
    console.log(this.selectSubTarea());
  }
}
