import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balothietkeriengComponent } from './balothietkerieng.component';

describe('balothietkeriengComponent', () => {
  let component: balothietkeriengComponent;
  let fixture: ComponentFixture<balothietkeriengComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balothietkeriengComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balothietkeriengComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
