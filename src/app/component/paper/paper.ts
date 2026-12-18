import { Component, Input, output } from '@angular/core';
import { LoveNote } from '../../common/love-note';

@Component({
  selector: 'app-paper',
  imports: [],
  templateUrl: './paper.html',
  styleUrl: './paper.scss',
})
export class Paper {
  @Input({ required: true }) note!: LoveNote;
  @Input() unfolded = false;

  closed = output<void>();

  readonly colors: Record<LoveNote['color'], string> = {
    pink: '#F1B7C3',
    blue: '#B8D0E9',
    yellow: '#EFD59D',
    green: '#B5D8BF',
    purple: '#CAB7E4'
  };
}
