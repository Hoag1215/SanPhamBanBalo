import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balolaptopComponent } from './balolaptop.component';

describe('balolaptopComponent', () => {
  let component: balolaptopComponent;
  let fixture: ComponentFixture<balolaptopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balolaptopComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balolaptopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
