import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MPrincipalComponent } from './m-principal.component';

describe('MPrincipalComponent', () => {
  let component: MPrincipalComponent;
  let fixture: ComponentFixture<MPrincipalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MPrincipalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MPrincipalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
