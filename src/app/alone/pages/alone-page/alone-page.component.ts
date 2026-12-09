import { Component } from '@angular/core';
import { CounterAloneComponent } from '../../components/counter/counter-alone.component';
// import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  // imports: [CommonModule],

  templateUrl: './alone-page.component.html',
  styleUrl: './alone-page.component.css',
  imports: [CounterAloneComponent],
})
export class AlonePageComponent {}
