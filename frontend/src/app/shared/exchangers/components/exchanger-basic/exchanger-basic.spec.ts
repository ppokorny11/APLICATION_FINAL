import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerBasic } from './exchanger-basic';

describe('ExchangerBasic', () => {
  let component: ExchangerBasic;
  let fixture: ComponentFixture<ExchangerBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerBasic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerBasic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
