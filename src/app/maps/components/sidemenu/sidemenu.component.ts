import { Component } from '@angular/core';

interface MenuItem {
  name: string,
  route:string,
  icon:string,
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
    { route: '/maps/fullscreen',
      name: 'fullscreen',
      icon: 'bi bi-map'
    },
    {
      route: '/maps/properties',
      name: 'properties',
      icon: 'bi bi-house-heart'
    },
    {
      route: '/maps/markers',
      name: 'markers',
      icon: 'bi bi-geo-alt'
    },
    {
      route: '/maps/zoom-range',
      name: 'zoom-range',
      icon: 'bi bi-plus-slash-minus'
    },
    {
      route: '/alone',
      name: 'Alone',
      icon: 'bi bi-hdd-stack',
    },
  ];
}
