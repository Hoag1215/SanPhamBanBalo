import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balochongnuocComponent } from './balochongnuoc.component';

describe('balochongnuocComponent', () => {
  let component: balochongnuocComponent;
  let fixture: ComponentFixture<balochongnuocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balochongnuocComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balochongnuocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
