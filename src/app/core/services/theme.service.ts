import { Injectable, signal, effect } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'app-theme';

  readonly mode = signal<ThemeMode>(this._getSaved());

  constructor() {
    // Apply theme whenever signal changes
    effect(() => {
      this._apply(this.mode());
    });
  }

  toggle() {
    this.mode.set(this.mode() === 'dark' ? 'light' : 'dark');
  }

  private _getSaved(): ThemeMode {
    const saved = localStorage.getItem(this.STORAGE_KEY) as ThemeMode;
    return saved === 'light' ? 'light' : 'dark';
  }

  private _apply(mode: ThemeMode) {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    localStorage.setItem(this.STORAGE_KEY, mode);
  }
}
