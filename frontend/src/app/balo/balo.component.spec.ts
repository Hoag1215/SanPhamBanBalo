import { ComponentFixture, TestBed } from '@angular/core/testing';

import { baloComponent } from './balo.component';

describe('baloComponent', () => {
  let component: baloComponent;
  let fixture: ComponentFixture<baloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [baloComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(baloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
