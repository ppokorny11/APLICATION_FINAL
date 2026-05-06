import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationSoftware } from './station-software';

describe('StationSoftware', () => {
  let component: StationSoftware;
  let fixture: ComponentFixture<StationSoftware>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationSoftware]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationSoftware);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
