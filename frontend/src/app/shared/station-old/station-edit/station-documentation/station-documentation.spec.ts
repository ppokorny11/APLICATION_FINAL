import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationDocumentation } from './station-documentation';

describe('StationDocumentation', () => {
  let component: StationDocumentation;
  let fixture: ComponentFixture<StationDocumentation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationDocumentation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationDocumentation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
