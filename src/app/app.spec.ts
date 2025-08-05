import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('dad-joker2');
  });

  it('should show rating buttons after clicking get another joke', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    
    // Initially rating buttons should not be visible
    expect(compiled.querySelector('.rating-buttons')).toBeNull();
    
    // Click the "Get Another Joke" button
    button?.click();
    fixture.detectChanges();
    
    // Rating buttons should now be visible
    expect(compiled.querySelector('.rating-buttons')).toBeTruthy();
    expect(compiled.querySelectorAll('app-reaction-thumb')).toHaveSize(2);
  });

  it('should highlight selected rating button', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const getJokeButton = compiled.querySelector('button');
    
    // Click to show rating buttons
    getJokeButton?.click();
    fixture.detectChanges();
    
    const thumbsUpComponent = compiled.querySelector('app-reaction-thumb[direction="up"]') as HTMLElement;
    const thumbsUpButton = thumbsUpComponent?.querySelector('button') as HTMLElement;
    
    // Click thumbs up
    thumbsUpButton?.click();
    fixture.detectChanges();
    
    // Thumbs up button should have selected class
    expect(thumbsUpButton.classList.contains('selected')).toBeTruthy();
  });
});
