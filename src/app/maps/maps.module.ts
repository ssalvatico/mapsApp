import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullScreenPageComponent } from './pages/full-screen-page/full-screen-page.component';
import { MapsLayoutComponent } from './layout/maps-layout.component/maps-layout.component';
import { MapsRoutingModule } from './maps-routing.module';
import { MarkersPageComponent } from './pages/markers-page/markers-page.component';
import { MinimapComponent } from './components/minimap/minimap.component';
import { PropertiesPageComponent } from './pages/properties-page/properties-page.component';
import { SidemenuComponent } from './components/sidemenu/sidemenu.component';
import { ZoomRangePageComponent } from './pages/zoom-range-page/zoom-range-page.component';
import { CounterAloneComponent } from '../alone/components/counter/counter-alone.component';

@NgModule({
  declarations: [
    FullScreenPageComponent,
    MapsLayoutComponent,
    MarkersPageComponent,
    MinimapComponent,
    PropertiesPageComponent,
    SidemenuComponent,
    ZoomRangePageComponent,
  ],
  imports: [CommonModule, MapsRoutingModule, CounterAloneComponent],
})
export class MapsModule {}
