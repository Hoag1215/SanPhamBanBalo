import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balocaocapComponent } from './balocaocap.component';

describe('balocaocapComponent', () => {
  let component: balocaocapComponent;
  let fixture: ComponentFixture<balocaocapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balocaocapComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balocaocapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
