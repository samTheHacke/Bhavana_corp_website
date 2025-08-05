import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lofin } from './lofin';

describe('Lofin', () => {
  let component: Lofin;
  let fixture: ComponentFixture<Lofin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lofin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lofin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
