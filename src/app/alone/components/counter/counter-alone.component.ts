import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'counter-alone',
    imports: [],
    template: `
    <h3>Counter: {{ counter }}</h3>
    <button
        class="btn btn-primary"
        (click)="counter+=1"
    >+1
    </button>
    <button
        class="btn btn-secondary mx-2"
        (click)="counter = 0"
    >Reset
    </button>
    `,
    styles: `
        :host{
            display: block;
        }
    `
})

export class CounterAloneComponent implements OnInit {

    @Input('counter')
    public counter:number = 0;
    
    constructor() { }
    ngOnInit() { }
}