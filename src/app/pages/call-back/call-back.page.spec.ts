import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CallBackPage } from './call-back.page';

describe('CallBackPage', () => {
  let component: CallBackPage;
  let fixture: ComponentFixture<CallBackPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CallBackPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
