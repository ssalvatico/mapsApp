import { AfterViewInit, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { env } from '../../../../environments/environment';
import { Map } from 'mapbox-gl/esm';

@Component({
  standalone: false,
  styleUrl: './zoom-range-page.css',
  templateUrl: './zoom-range-page.html',
})
export class ZoomRangePageComponent implements AfterViewInit {

  @ViewChild('map') divMap?:ElementRef;
//public divMap?:ElementRef

  public map?:Map;
  public currentZoom = signal<number>(8);
  
  ngAfterViewInit(): void {

    if(!this.divMap) return;
    
    this.map = new Map({
      container : this.divMap?.nativeElement, // container ID del DOM
      accessToken: env.MAPBOX_TOKEN,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-58.37, -34.61],
      zoom: this.currentZoom(),
    });
    this.mapListeners();
  }

  mapListeners(){
    if(!this.map) throw new Error("Mapa no inicializado");

    this.map.on('zoom', (event) => {
      this.currentZoom.set(this.map!.getZoom());
    })
    
  }

  zoomIn(){
    this.map?.zoomIn()
  }
  zoomOut(){
    this.map?.zoomOut()
  }

}
