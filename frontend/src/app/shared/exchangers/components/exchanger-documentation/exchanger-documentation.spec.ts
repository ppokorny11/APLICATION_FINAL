import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerDocumentation } from './exchanger-documentation';

describe('ExchangerDocumentation', () => {
  let component: ExchangerDocumentation;
  let fixture: ComponentFixture<ExchangerDocumentation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerDocumentation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerDocumentation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
