import { Component } from '@angular/core';

@Component({
  selector: 'app-sidemenu',
  standalone: false,
  template: `<p>sidemenu works!</p>`,
  styles: `
    :host {
    display: block;
  }
`,
})
export class SidemenuComponent {}
