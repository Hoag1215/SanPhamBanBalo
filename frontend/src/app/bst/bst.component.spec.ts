import { ComponentFixture, TestBed } from '@angular/core/testing';

import { bstComponent } from './bst.component';

describe('bstComponent', () => {
  let component: bstComponent;
  let fixture: ComponentFixture<bstComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [bstComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(bstComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
