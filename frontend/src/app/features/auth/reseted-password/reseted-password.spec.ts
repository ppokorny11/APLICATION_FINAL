import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetedPassword } from './reseted-password';

describe('ResetedPassword', () => {
  let component: ResetedPassword;
  let fixture: ComponentFixture<ResetedPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetedPassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResetedPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
