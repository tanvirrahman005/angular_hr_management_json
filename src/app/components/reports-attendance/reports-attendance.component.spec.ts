import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsAttendanceComponent } from './reports-attendance.component';

describe('ReportsAttendanceComponent', () => {
  let component: ReportsAttendanceComponent;
  let fixture: ComponentFixture<ReportsAttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportsAttendanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportsAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
