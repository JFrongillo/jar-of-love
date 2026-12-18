import { Component, Input, Output, EventEmitter } from '@angular/core';
import { LoveNote } from '../../common/love-note';

const rotations = [-12, 8, -5, 11];

export type JarPhase =
  | 'closed'
  | 'opening'
  | 'extracting'
  | 'unfolding'
  | 'reading';

@Component({
  selector: 'app-love-jar',
  imports: [],
  templateUrl: './love-jar.html',
  styleUrl: './love-jar.scss',
})
export class LoveJar {
  @Input() phase: JarPhase = 'closed';
  @Input() noteColor = '#F1B7C3';


  @Output() jarClicked = new EventEmitter<void>();


  readonly colors = [
    '#F1B7C3', // Pink
    '#B8D0E9', // Blue
    '#EFD59D', // Yellow
    '#CAB7E4', // Purple
    '#B5D8BF'  // Green
  ];

  readonly papers = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: 81 + (i % 4) * 40,
    y: 127 + Math.floor(i / 4) * 27,
    rotation: [-9, 7, -5, 10][i % 4],
    color: this.colors[i % this.colors.length]
  }));
  onJarClick(): void {
    this.jarClicked.emit();
  }

    get isOpen(): boolean {
    return this.phase !== 'closed';
  }

  get isExtracting(): boolean {
    return ['extracting', 'unfolding', 'reading']
      .includes(this.phase);
  }

  get isUnfolding(): boolean {
    return ['unfolding', 'reading']
      .includes(this.phase);
  }
}
