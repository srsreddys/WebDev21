import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Treadingproduct } from './treadingproduct';

describe('Treadingproduct', () => {
  let component: Treadingproduct;
  let fixture: ComponentFixture<Treadingproduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Treadingproduct],
    }).compileComponents();

    fixture = TestBed.createComponent(Treadingproduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
