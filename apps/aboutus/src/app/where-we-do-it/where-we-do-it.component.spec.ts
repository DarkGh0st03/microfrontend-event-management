import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhereWeDoItComponent } from './where-we-do-it.component';

describe('WhereWeDoItComponent', () => {
  let component: WhereWeDoItComponent;
  let fixture: ComponentFixture<WhereWeDoItComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhereWeDoItComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WhereWeDoItComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
