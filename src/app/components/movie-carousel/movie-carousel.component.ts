import { Component, Input } from '@angular/core';
import { Movie } from 'src/app/models/movie';

@Component({
  selector: 'app-movie-carousel',
  templateUrl: './movie-carousel.component.html',
  styleUrls: ['./movie-carousel.component.sass']
})
export class MovieCarouselComponent {

  @Input() title = '';
  @Input() icon: string = '';
  @Input() movies: any[] = [];

}