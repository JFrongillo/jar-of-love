import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { LoveNotesComponent } from './love-notes-component';

describe('LoveNotesComponent', () => {
  let component: LoveNotesComponent;
  let fixture: ComponentFixture<LoveNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoveNotesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoveNotesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reach the reading phase after selecting a note', async () => {
    vi.useFakeTimers();

    try {
      component.selectRandomNote();
      await vi.advanceTimersByTimeAsync(1400);

      expect(component.phase()).toBe('reading');
      expect(component.selectedNote()).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
