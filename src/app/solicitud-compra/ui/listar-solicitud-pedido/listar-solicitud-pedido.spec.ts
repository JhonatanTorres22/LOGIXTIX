import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarSolicitudPedido } from './listar-solicitud-pedido';

describe('ListarSolicitudPedido', () => {
  let component: ListarSolicitudPedido;
  let fixture: ComponentFixture<ListarSolicitudPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarSolicitudPedido]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarSolicitudPedido);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
