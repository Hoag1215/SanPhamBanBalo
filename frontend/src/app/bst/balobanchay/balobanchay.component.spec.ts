import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balobanchayComponent } from './balobanchay.component';

describe('balobanchayComponent', () => {
  let component: balobanchayComponent;
  let fixture: ComponentFixture<balobanchayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balobanchayComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balobanchayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
