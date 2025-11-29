import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailSubtarea } from './detail-subtarea';

describe('DetailSubtarea', () => {
  let component: DetailSubtarea;
  let fixture: ComponentFixture<DetailSubtarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailSubtarea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailSubtarea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
