import { Component } from '@angular/core';
import { Movie } from 'src/app/models/movie';
import { MovieService } from 'src/app/services/movie.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.sass']
})
export class HomeComponent {

  movies: Movie[] = [];

  constructor(
    private movieService: MovieService
  ) {}

  bannerMovie!: Movie;

  ngOnInit(): void {
    this.movieService.getPopularMovies().subscribe({
      next: (response) => {

        this.movies = response.results.map((movie: any) => ({
          id: movie.id,
          title: movie.title,
          year: Number(movie.release_date?.split('-')[0]),
          rating: movie.vote_average,
          genre: '',
          image: 'https://image.tmdb.org/t/p/w500' + movie.poster_path,
          overview: movie.overview,
          backdrop: 'https://image.tmdb.org/t/p/original' + movie.backdrop_path
        }));

        this.bannerMovie = this.movies[0];
      }
    });
  }



  
}