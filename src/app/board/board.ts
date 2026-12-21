import { Component, computed, inject } from '@angular/core';
import { Game } from '../game';
import { Square } from '../square/square';

@Component({
  imports: [Square],
  selector: 'app-board',
  templateUrl: './board.html',
})
export class Board {
  protected readonly game = inject(Game);

  // Where to paint the line over the three winning squares (the board is 300 x 300)
  protected readonly strike = computed(() => {
    const line = this.game.winningLine();
    if (!line) return null;

    const [from, , to] = line.map((i) => ({
      x: (i % 3) * 100 + 50,
      y: Math.floor(i / 3) * 100 + 50,
    }));
    // Start before the first mark and end after the last one
    const extraX = Math.sign(to.x - from.x) * 40;
    const extraY = Math.sign(to.y - from.y) * 40;

    return { x1: from.x - extraX, y1: from.y - extraY, x2: to.x + extraX, y2: to.y + extraY };
  });
}
