import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Filteration } from './filteration';

describe('Filteration', () => {
  let component: Filteration;
  let fixture: ComponentFixture<Filteration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filteration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Filteration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
