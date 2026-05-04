import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balothoitrangComponent } from './balothoitrangcomponent';

describe('balochongnuocComponent', () => {
  let component: balothoitrangComponent;
  let fixture: ComponentFixture<balothoitrangComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balothoitrangComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balothoitrangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
