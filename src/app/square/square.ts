import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-square',
  templateUrl: './square.html',
})
export class Square {
  readonly value = input.required<string | null>();
  // Who plays next: shown as a preview when the mouse is over an empty square
  readonly next = input.required<string>();
  readonly disabled = input(false);
  readonly play = output<void>();
}
