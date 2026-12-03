import { Component } from '@angular/core';

interface MenuItem {
  name: string,
  route:string,
}


@Component({
  selector: 'maps-sidemenu',
  standalone: false,
  templateUrl: './sidemenu.component.html',
  styles: `
  :host {
    display: block;
  }

`,
})
export class SidemenuComponent {

  public selectedTag:string = 'fullscreen';

  public menuItems:MenuItem[] = [
    { route: '/maps/fullscreen', name: 'fullscreen' },
    { route: '/maps/properties', name: 'properties' },
    { route: '/maps/markers', name: 'markers' },
    { route: '/maps/zoom-range', name: 'zoom-range' },
  ];
}
