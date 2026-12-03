import { AfterViewInit, Component, ElementRef, OnDestroy, signal, ViewChild } from '@angular/core';
import { env } from '../../../../environments/environment';
import { LngLat, Map } from 'mapbox-gl/esm';

@Component({
  standalone: false,
  templateUrl: './zoom-range-page.html',
})
export class ZoomRangePageComponent implements AfterViewInit, OnDestroy {

  @ViewChild('map') divMap?:ElementRef;
//public divMap?:ElementRef

  private initialLngLat = [14.387, 49.243];

  private _long = signal<number>(this.initialLngLat[0]);
  private _lat = signal<number>(this.initialLngLat[1]);

  public long = this._long.asReadonly();
  public lat = this._lat.asReadonly();
  
  public map?:Map;
  public currentZoom = signal<number>(5);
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
    this.mapListeners();
  }

  mapListeners(){
    if(!this.map) throw new Error("Mapa no inicializado");

    this.map.on('zoom', (event) => {
      this.currentZoom.set(this.map!.getZoom());
    });

    this.map.on('zoomend', (event) => {
      if(this.map!.getZoom() < 18) return;
      this.map!.zoomTo(18);
    })
    
    this.map.on('move', () => {
      this.currentLngLat = this.map!.getCenter();
      this._lat.set(this.currentLngLat.lat);
      this._long.set(this.currentLngLat.lng);
    })
  }

  zoomIn(){
    this.map?.zoomIn()
  }
  zoomOut(){
    this.map?.zoomOut()
  }

  zoomBar(value:string){
    const num:number = Number(value);
    this.currentZoom.set(num);
    this.map!.zoomTo(num);
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
