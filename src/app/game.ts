import { Service, computed, signal } from '@angular/core';

export type Player = 'X' | 'O';
export type Cell = Player | null;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // columns
  [0, 4, 8],
  [2, 4, 6], // diagonals
];

const EMPTY_BOARD: Cell[] = Array(9).fill(null);

@Service()
export class Game {
  // The only state we store
  private readonly cells = signal<Cell[]>(EMPTY_BOARD);

  // What the components can read
  readonly squares = this.cells.asReadonly();

  // Everything else is calculated from the squares
  readonly currentPlayer = computed<Player>(() => {
    const moves = this.squares().filter((cell) => cell !== null).length;
    return moves % 2 === 0 ? 'X' : 'O';
  });

  // The three squares that won, or null
  readonly winningLine = computed(() => {
    const squares = this.squares();
    return (
      LINES.find(
        ([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c],
      ) ?? null
    );
  });

  readonly winner = computed<Cell>(() => {
    const line = this.winningLine();
    return line ? this.squares()[line[0]] : null;
  });

  readonly isDraw = computed(() => !this.winner() && this.squares().every((cell) => cell !== null));

  play(index: number): void {
    if (this.squares()[index] || this.winner()) return;

    const player = this.currentPlayer();
    this.cells.update((cells) => cells.map((cell, i) => (i === index ? player : cell)));
  }

  reset(): void {
    this.cells.set(EMPTY_BOARD);
  }
}
