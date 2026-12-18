import { Component, signal } from '@angular/core';
import { LoveNotesComponent } from './component/love-notes-component/love-notes-component';

@Component({
  selector: 'app-root',
  imports: [LoveNotesComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('jar-of-love');
}
