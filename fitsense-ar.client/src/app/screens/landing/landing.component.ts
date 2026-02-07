import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  template: `
    <div class="landing">
      <h1>Welcome to FitSense AR</h1>
      <button routerLink="/camera-permission">Try Live</button>
      <button routerLink="/products">Use Sample Model</button>
    </div>
  `,
  styles: [`.landing { text-align: center; margin-top: 10vh; } button { margin: 1em; font-size: 1.2em; }`]
})
export class LandingComponent {}
