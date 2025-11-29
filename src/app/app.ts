import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BlogPost } from './blog-post/blog-post';
import { BlogService } from './blog.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, BlogPost],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Blog Application Title Pass';

  getTitle() {
    return this.title;
  }

  imageSrc = 'https://placehold.co/600x400';

  blogs = ['Banana', 'Apple', 'Orange', 'Mango'];

  onClick() {
    console.log('Hello Button cliked');
  }

  blogPosts;
  constructor(service: BlogService) {
    this.blogPosts = service.getBlogPost();
  }

  email = 'test@gmail.com';
  onSave() {
    console.log(this.email);
  }



}
