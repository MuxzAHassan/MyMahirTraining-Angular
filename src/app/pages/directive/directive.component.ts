import { Component } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';

@Component({
  selector: 'app-directive',
  imports: [...SharedModuels],
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css'
})

export class DirectiveComponent {
  public showListCars: boolean = false;
  public cars = [
    {name: "Lotus", description: "Evora", labelx: "U.K", labely: "416hp", labelz: "RM488K"},
    {name: "Koneggsegg", description: "Agera RS", labelx: "Sweden", labely: "1160hp", labelz: "RM9m"},
    {name: "Bugatti", description: "Gemera" , labelx: "France", labely: "2300hp", labelz: "RM10m"},
    {name: "Ferrari", description: "SF90 Stradale" , labelx: "Italy", labely: "1000hp", labelz: "RM2.3m"}
  ];

  onToggleChange(){
    this.showListCars = !this.showListCars;
    console.log('boolean vlalue: ', this.showListCars);
  }
}
