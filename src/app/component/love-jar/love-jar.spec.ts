import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoveJar } from './love-jar';

describe('LoveJar', () => {
  let component: LoveJar;
  let fixture: ComponentFixture<LoveJar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoveJar],
    }).compileComponents();

    fixture = TestBed.createComponent(LoveJar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
