import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DarkModeService {

  private _darkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

  get darkMode(): boolean {
    return this._darkMode;
  }

  constructor() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      this._darkMode = event.matches;
    });
  }

}