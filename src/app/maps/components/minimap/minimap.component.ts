import { Component } from '@angular/core';

@Component({
  selector: 'maps-minimap',
  standalone: false,
  templateUrl: './minimap.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class MinimapComponent {}
