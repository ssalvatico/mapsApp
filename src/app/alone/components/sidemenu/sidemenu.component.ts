import { Component } from '@angular/core';
import { MapsRoutingModule } from '../../../maps/maps-routing.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  name: string,
  route:string,
  icon:string,
}


@Component({
  selector: 'sidemenu-alone',
  standalone: true,
  imports: [CommonModule ,RouterModule],
  templateUrl: './sidemenu.component.html',
  styles: `
  :host {
    display: block;
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 999;
  }

`,
})
export class SidemenuAloneComponent {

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
