import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationSite } from './station-site';

describe('StationSite', () => {
  let component: StationSite;
  let fixture: ComponentFixture<StationSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationSite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationSite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
