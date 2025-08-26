import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssTransEnCoursComponent } from './ass-trans-en-cours.component';

describe('AssTransEnCoursComponent', () => {
  let component: AssTransEnCoursComponent;
  let fixture: ComponentFixture<AssTransEnCoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssTransEnCoursComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssTransEnCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
