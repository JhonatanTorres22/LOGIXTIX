import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignarProductoProveedor } from './asignar-producto-proveedor';

describe('AsignarProductoProveedor', () => {
  let component: AsignarProductoProveedor;
  let fixture: ComponentFixture<AsignarProductoProveedor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsignarProductoProveedor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignarProductoProveedor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
