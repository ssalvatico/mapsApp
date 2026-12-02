import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { env } from '../../../../environments/environment';
import { Map } from 'mapbox-gl/esm';

@Component({
  standalone: false,
  styleUrl: './full-screen-page.css',
  templateUrl: './full-screen-page.html',
})
export class FullScreenPageComponent implements AfterViewInit {

  @ViewChild('map') divMap?:ElementRef;
//public divMap?:ElementRef
  
  ngAfterViewInit(): void {

    if(!this.divMap) return;
    
    const map = new Map({
      container : this.divMap?.nativeElement, // container ID del DOM
      accessToken: env.MAPBOX_TOKEN,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-58.37, -34.61],
      zoom: 5,
    });

  }

}
