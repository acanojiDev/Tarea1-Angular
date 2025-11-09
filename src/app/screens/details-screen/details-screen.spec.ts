import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsScreen } from './details-screen';

describe('DetailsScreen', () => {
  let component: DetailsScreen;
  let fixture: ComponentFixture<DetailsScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
