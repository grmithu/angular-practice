import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  getBlogPost() {
    return [
      {
        Title: 'Blog Post 101',
        Description: 'Sample blog post 1',
        Author: 'John Doe',
      },
      {
        Title: 'Blog Post 2',
        Description: 'Sample blog post 2',
        Author: 'Hasne Ara',
      },
    ];
  }
}
