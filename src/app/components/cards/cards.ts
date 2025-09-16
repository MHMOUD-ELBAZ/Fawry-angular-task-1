import { Component, effect, input, signal } from '@angular/core';
import { Post } from '../../models/post.model';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-cards',
  imports: [NgClass],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {
  inputPost = input<Post[]>(); 
}
