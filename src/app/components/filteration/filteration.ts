import { Component, output } from '@angular/core';

@Component({
  selector: 'app-filteration',
  imports: [],
  templateUrl: './filteration.html',
  styleUrl: './filteration.css'
})
export class Filteration {
  searchText = output<string>();

  search(text: string){
    this.searchText.emit(text); 
  }
}
