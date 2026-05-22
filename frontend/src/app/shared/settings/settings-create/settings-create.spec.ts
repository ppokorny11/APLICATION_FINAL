import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsCreate } from './settings-create';

describe('SettingsCreate', () => {
  let component: SettingsCreate;
  let fixture: ComponentFixture<SettingsCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
