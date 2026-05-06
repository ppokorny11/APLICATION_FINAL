import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerSite } from './exchanger-site';

describe('ExchangerSite', () => {
  let component: ExchangerSite;
  let fixture: ComponentFixture<ExchangerSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerSite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerSite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
