import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balomoiveComponent } from './balomoive.component';

describe('balomoiveComponent', () => {
  let component: balomoiveComponent;
  let fixture: ComponentFixture<balomoiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balomoiveComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balomoiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
