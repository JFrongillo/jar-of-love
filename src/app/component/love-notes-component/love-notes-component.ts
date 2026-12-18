import { Component, OnDestroy, signal } from '@angular/core';
import { LoveNote } from '../../common/love-note';
import notesData from './love-notes.json';
import { Paper } from '../paper/paper';
import { JarPhase, LoveJar } from '../love-jar/love-jar';

@Component({
  selector: 'app-love-notes-component',
  imports: [Paper, LoveJar],
  templateUrl: './love-notes-component.html',
  styleUrl: './love-notes-component.scss',
})
export class LoveNotesComponent implements OnDestroy {
  readonly phase = signal<JarPhase>('closed');
  readonly selectedNote = signal<LoveNote | null>(null);

  readonly notes: LoveNote[] = notesData as LoveNote[];

  readonly colors: Record<LoveNote['color'], string> = {
    pink: '#F1B7C3',
    blue: '#B8D0E9',
    yellow: '#EFD59D',
    green: '#B5D8BF',
    purple: '#CAB7E4'
  };

  private timers: ReturnType<typeof setTimeout>[] = [];

  selectRandomNote(): void {
    if (this.phase() !== 'closed' || this.notes.length === 0) {
      return;
    }

    const index = Math.floor(Math.random() * this.notes.length);

    this.selectedNote.set(this.notes[index]);
    this.phase.set('opening');

    this.schedule('extracting', 450);
    this.schedule('unfolding', 1250);
    this.schedule('reading', 1400);
  }

  private schedule(phase: JarPhase, delay: number): void {
    const timer = setTimeout(() => {
      this.phase.set(phase);
    }, delay);

    this.timers.push(timer);
  }

  reset(): void {
    this.timers.forEach(clearTimeout);
    this.timers = [];

    this.phase.set('closed');
    this.selectedNote.set(null);
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearTimeout);
  }
}
