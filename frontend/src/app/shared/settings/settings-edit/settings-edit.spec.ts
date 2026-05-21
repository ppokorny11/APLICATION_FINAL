import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsEdit } from './settings-edit';

describe('SettingsEdit', () => {
  let component: SettingsEdit;
  let fixture: ComponentFixture<SettingsEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
