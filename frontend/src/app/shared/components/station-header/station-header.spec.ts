import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationHeader } from './station-header';

describe('StationHeader', () => {
  let component: StationHeader;
  let fixture: ComponentFixture<StationHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
