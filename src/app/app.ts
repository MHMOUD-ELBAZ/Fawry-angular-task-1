import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cards } from "./components/cards/cards";
import { Filteration } from "./components/filteration/filteration";
import { Post } from './models/post.model';
import * as postsData from '../assets/posts.json';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cards, Filteration],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  allPosts:Array<Post> = [];
  filterdPosts = signal<Post[]>([]);

  ngOnInit(): void {
    this.allPosts = (postsData as any).default; 
  }

  search(searchText: string){
    this.filterdPosts.set(
      this.allPosts.filter(post=> post.title.includes(searchText))
    )
  }
}
