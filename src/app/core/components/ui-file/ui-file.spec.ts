import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiFile } from './ui-file';

describe('UiFile', () => {
  let component: UiFile;
  let fixture: ComponentFixture<UiFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiFile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
