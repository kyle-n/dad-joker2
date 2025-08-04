import { Component, ResourceRef, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DadJoke } from './dad-joke';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dad-joker2');
  protected readonly clickCount = signal(0);
  protected readonly joke: ResourceRef<string | undefined>

  constructor(
    readonly dadJokeService: DadJoke
  ) {
    this.joke = dadJokeService.getJoke(this.clickCount);
  }

  protected incrementClickCount(): void {
    this.clickCount.update(count => count + 1);
  }
}
