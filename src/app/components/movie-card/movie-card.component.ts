import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.sass']
})
export class MovieCardComponent {

  @Input() id = 0;
  @Input() title = '';
  @Input() year = 0;
  @Input() rating = 0;
  @Input() image = '';
  @Input() genre = '';

   constructor(private router: Router) {}

  goToDetails(): void {
    console.log(this.id);
    this.router.navigate(['/movie', this.id]);
  }
}