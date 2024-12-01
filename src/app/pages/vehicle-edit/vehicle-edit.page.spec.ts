import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleEditPage } from './vehicle-edit.page';

describe('VehicleEditPage', () => {
  let component: VehicleEditPage;
  let fixture: ComponentFixture<VehicleEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
