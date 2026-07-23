import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.sass']
})
export class MovieCardComponent {

  @Input() title = '';

  @Input() year = 0;

  @Input() rating = 0;

  @Input() image = '';

  @Input() genre = '';

}