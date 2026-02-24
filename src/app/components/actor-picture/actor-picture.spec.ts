import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActorPicture } from './actor-picture';

describe('ActorPicture', () => {
  let component: ActorPicture;
  let fixture: ComponentFixture<ActorPicture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActorPicture]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActorPicture);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
