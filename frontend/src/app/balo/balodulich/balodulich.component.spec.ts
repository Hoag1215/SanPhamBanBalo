import { ComponentFixture, TestBed } from '@angular/core/testing';

import { balodulichComponent } from './balodulich.component';

describe('balodulichComponent', () => {
  let component: balodulichComponent;
  let fixture: ComponentFixture<balodulichComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [balodulichComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(balodulichComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
