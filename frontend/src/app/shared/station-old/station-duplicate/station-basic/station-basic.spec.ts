import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationBasic } from './station-basic';

describe('StationBasic', () => {
  let component: StationBasic;
  let fixture: ComponentFixture<StationBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationBasic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationBasic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
