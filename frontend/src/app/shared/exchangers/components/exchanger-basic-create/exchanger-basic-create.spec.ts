import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerBasicCreate } from './exchanger-basic-create';

describe('ExchangerBasicCreate', () => {
  let component: ExchangerBasicCreate;
  let fixture: ComponentFixture<ExchangerBasicCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerBasicCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerBasicCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
