import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { LngLat, Map, Marker } from 'mapbox-gl/esm';
import { env } from '../../../../environments/environment';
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
export class MinimapComponent implements AfterViewInit{
  
  @Input() lngLat?: [number, number]

  @ViewChild('map') miniMap?:ElementRef;
  
  ngAfterViewInit(): void {
    if( !this.lngLat ) throw new Error("LngLat can't be null");
    if( !this.miniMap?.nativeElement ) throw new Error("MiniMap not found");    

    const miniMap = new Map({
      container : this.miniMap.nativeElement,
      accessToken : env.MAPBOX_TOKEN,
      style: 'mapbox://styles/mapbox/standard',
      center : [this.lngLat[0], this.lngLat[1]],
      zoom : 17,
      interactive: false,
    });

    const lngLat = new LngLat(this.lngLat[0], this.lngLat[1]);

    const color = '#xxxxxx'.replace(/x/g, y => (Math.random()*16|0).toString(16));
    const marker = new Marker({
      color,
      draggable: false,
    })
      .setLngLat(lngLat)
      .addTo(miniMap);
  }
}
