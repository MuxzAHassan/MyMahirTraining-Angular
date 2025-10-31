import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModuels } from '../../shared/shared-modules';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule, SharedModuels],
  standalone: true,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {
  public myName: String;
  textInput: String;

  constructor() {
    this.myName = 'Ali';
    this.textInput = '';
  }

  tukarNama() {
    this.myName = this.textInput;
  }
  btnClick() {
    let length: number = 10;
    let width: number = 3;
    if(length > 9) {
      console.log('Length: ', length);
      console.log('Width: ', width);
      console.log('Area: ', calculateArea(length, width));
    }
    else{
      console.log('Length is less than 10');
    }

    function calculateArea(length: number, width: number) {
      return length * width;
    }
  }

  btnArray() {
    var cars: Array<string> = ["Ferrari", "Lotus", "Aston Martin"];
    console.log('All cars in array: ', cars);
    console.log('Cars in index 1', cars[1]);

    cars[2] = "Mercedes";
    console.log('New car listing: ', cars);

    cars.push("Tesla");
    console.log("Latest car lists after push: ", cars);

    cars.unshift("Lamborghini");
    console.log(cars);

    for(let i = 0; i < cars.length; i++){
      console.log("Car brands that I like: ", cars[i]);
    }

    for(let car of cars) {
      console.log("I want to buy ", car);
    }
  }
}
