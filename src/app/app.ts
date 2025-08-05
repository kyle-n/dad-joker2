import { Component, ResourceRef, signal } from '@angular/core';
import { DadJoke } from './dad-joke';
import { ReactionThumb } from './reaction-thumb';

@Component({
  selector: 'app-root',
  imports: [ReactionThumb],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dad-joker2');
  protected readonly clickCount = signal(0);
  protected readonly joke: ResourceRef<string | undefined>;
  protected readonly showRatingButtons = signal(false);
  protected readonly selectedRating = signal<'up' | 'down' | null>(null);

  constructor(
    readonly dadJokeService: DadJoke
  ) {
    this.joke = dadJokeService.getJoke(this.clickCount);
  }

  protected incrementClickCount(): void {
    this.clickCount.update(count => count + 1);
    this.showRatingButtons.set(true);
    this.selectedRating.set(null);
  }

  protected rateJoke(rating: 'up' | 'down'): void {
    this.selectedRating.set(rating);
  }
}
