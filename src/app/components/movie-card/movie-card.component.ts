import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from 'src/app/models/movie';
import { FavoritesService } from 'src/app/services/favorites.service';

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
  @Input() movie!: Movie;

   constructor(
  private router: Router,
  private favoritesService: FavoritesService
) {}

  goToDetails(): void {
    if (this.movie.mediaType === 'tv') {
      this.router.navigate(['/series', this.movie.id]);
    } else {
      this.router.navigate(['/movie', this.movie.id]);
    }
  }
  

  toggleFavorite(): void {

    const movie: Movie = {
      id: this.id,
      title: this.title,
      year: this.year,
      rating: this.rating,
      genre: this.genre,
      image: this.image
    };
    this.favoritesService.toggleFavorite(this.movie);
  }

  isFavorite(): boolean {
    return this.favoritesService.isFavorite(this.movie.id);
  }
}