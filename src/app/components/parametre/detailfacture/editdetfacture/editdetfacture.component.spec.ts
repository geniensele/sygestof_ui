import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditdetfactureComponent } from './editdetfacture.component';

describe('EditdetfactureComponent', () => {
  let component: EditdetfactureComponent;
  let fixture: ComponentFixture<EditdetfactureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditdetfactureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditdetfactureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
