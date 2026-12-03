import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { LngLat, Map, Marker } from 'mapbox-gl/esm';
import { env } from '../../../../environments/environment';


interface MarkerAndColor {
  color: string,
  marker: Marker,
}

@Component({
  standalone: false,
  templateUrl: './markers-page-component.html',
})
export class MarkersPageComponent {

  @ViewChild('map') divMap?:ElementRef;

  public currentMarkers: MarkerAndColor[] = [];

  private initialLngLat = [14.387, 49.243];

  private _long = signal<number>(this.initialLngLat[0]);
  private _lat = signal<number>(this.initialLngLat[1]);

  public long = this._long.asReadonly();
  public lat = this._lat.asReadonly();
  
  public map?:Map;
  public currentZoom = signal<number>(10);
  public currentLngLat:LngLat = new LngLat(this.initialLngLat[0], this.initialLngLat[1]);
  
  ngAfterViewInit(): void {

    if(!this.divMap) return;
    
    this.map = new Map({
      container : this.divMap?.nativeElement, // container ID del DOM
      accessToken: env.MAPBOX_TOKEN,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: this.currentLngLat,
      zoom: this.currentZoom(),
    });
  }


  createMarker(): void{
    if(!this.map) return;
    const color = '#xxxxxx'.replace(/x/g, y => (Math.random()*16|0).toString(16));
    const lngLat = this.map.getCenter();
    this.addMarker(lngLat, color);
  }
  

  addMarker(lngLat:LngLat, color:string): void{
    if(!this.map) return;

    const marker = new Marker({
      color,
      draggable: true,
    })
      .setLngLat( lngLat )
      .addTo( this.map );
    
    this.currentMarkers.push({ color, marker });
  }

  deleteMarker(index:number, event:any): void{
    event.stopPropagation();
    this.currentMarkers[index].marker.remove();
    this.currentMarkers.splice(index, 1);
  }

  flyTo(marker:Marker){
    this.map?.flyTo({
      zoom: 14,
      center: marker.getLngLat(),
      speed: 2,
    })
  }

  goTo00(): void{
    this.map?.flyTo({ center: [0, 0], zoom: 2});
  }

  getTextColor(hexColor: string): string {
    const hex = hexColor.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return brightness < 0.5 ? '#fff' : '#000';
  }
  
}
