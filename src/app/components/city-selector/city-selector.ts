import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-city-selector',
  templateUrl: './city-selector.html'
})
export class CitySelector {
  // @Output() cityChanged = new EventEmitter<string>();

  // onChange(city: string) {
  //   this.cityChanged.emit(city);
  // }

@Output() cityChanged = new EventEmitter<string>();

onChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  this.cityChanged.emit(value);
}
}