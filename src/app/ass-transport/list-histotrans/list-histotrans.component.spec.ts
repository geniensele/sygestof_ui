import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHistotransComponent } from './list-histotrans.component';

describe('ListHistotransComponent', () => {
  let component: ListHistotransComponent;
  let fixture: ComponentFixture<ListHistotransComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListHistotransComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListHistotransComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
