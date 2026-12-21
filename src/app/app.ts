import { Component, inject } from '@angular/core';
import { Board } from './board/board';
import { Game } from './game';

@Component({
  imports: [Board],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly game = inject(Game);
}
