import { Injectable, resource, ResourceRef, Signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DadJoke {
  getJoke(jokeRequested: Signal<unknown>): ResourceRef<string | undefined> {
    return resource({
      params: () => ({ jokeRequested: jokeRequested() }),
      loader: async () => {
        const response = await fetch('https://icanhazdadjoke.com/', {
          headers: {
            Accept: 'text/plain',
          },
        });
        const joke = await response.text();
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
        const errors = Math.random() < 0.5;
        if (errors) {
          throw new Error('Failed to fetch a joke');
        }
        return joke
      },
    });
  }
}
