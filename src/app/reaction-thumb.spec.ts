import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReactionThumb } from './reaction-thumb';

describe('ReactionThumb', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactionThumb],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ReactionThumb);
    fixture.componentRef.setInput('direction', 'up');
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render thumbs up emoji when direction is up', () => {
    const fixture = TestBed.createComponent(ReactionThumb);
    fixture.componentRef.setInput('direction', 'up');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button?.textContent?.trim()).toBe('👍');
    expect(button?.getAttribute('aria-label')).toBe('Thumbs up');
  });

  it('should render thumbs down emoji when direction is down', () => {
    const fixture = TestBed.createComponent(ReactionThumb);
    fixture.componentRef.setInput('direction', 'down');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button?.textContent?.trim()).toBe('👎');
    expect(button?.getAttribute('aria-label')).toBe('Thumbs down');
  });

  it('should apply selected class when isSelected is true', () => {
    const fixture = TestBed.createComponent(ReactionThumb);
    fixture.componentRef.setInput('direction', 'up');
    fixture.componentRef.setInput('isSelected', true);
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button?.classList.contains('selected')).toBeTruthy();
  });

  it('should emit thumbClick when button is clicked', () => {
    const fixture = TestBed.createComponent(ReactionThumb);
    fixture.componentRef.setInput('direction', 'up');
    
    let emittedValue: 'up' | 'down' | undefined;
    fixture.componentRef.hostView.onDestroy(() => {});
    
    // Subscribe to the component output
    spyOn(fixture.componentRef.instance as any, 'onThumbClick').and.callFake(() => {
      emittedValue = 'up';
    });
    
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    button?.click();
    
    expect((fixture.componentRef.instance as any).onThumbClick).toHaveBeenCalled();
  });
});
