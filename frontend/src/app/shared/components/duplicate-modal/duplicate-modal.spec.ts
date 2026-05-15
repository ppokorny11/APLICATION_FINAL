import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuplicateModal } from './duplicate-modal';

describe('DuplicateModal', () => {
  let component: DuplicateModal;
  let fixture: ComponentFixture<DuplicateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuplicateModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuplicateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
