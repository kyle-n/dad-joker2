import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-reaction-thumb',
  imports: [],
  templateUrl: './reaction-thumb.html',
  styleUrl: './reaction-thumb.css'
})
export class ReactionThumb {
  readonly direction = input.required<'up' | 'down'>();
  readonly isSelected = input<boolean>(false);
  protected readonly thumbClick = output<'up' | 'down'>();

  protected onThumbClick(): void {
    this.thumbClick.emit(this.direction());
  }

  protected get emoji(): string {
    return this.direction() === 'up' ? '👍' : '👎';
  }

  protected get ariaLabel(): string {
    return this.direction() === 'up' ? 'Thumbs up' : 'Thumbs down';
  }
}
