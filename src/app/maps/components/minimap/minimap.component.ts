import { Component } from '@angular/core';

@Component({
  selector: 'app-minimap',
  standalone: false,
  template: `<p>minimap works!</p>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class MinimapComponent {}
