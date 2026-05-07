import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSelf } from './user-self';

describe('UserSelf', () => {
  let component: UserSelf;
  let fixture: ComponentFixture<UserSelf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSelf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserSelf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
