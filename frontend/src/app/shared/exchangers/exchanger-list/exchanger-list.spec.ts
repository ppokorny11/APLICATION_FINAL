import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerList } from './exchanger-list';

describe('ExchangerList', () => {
  let component: ExchangerList;
  let fixture: ComponentFixture<ExchangerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
