import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/models/movie';
import { MovieService } from 'src/app/services/movie.service';
import { ProfileService } from 'src/app/services/profile.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.sass']
})
export class HomeComponent implements OnInit {

  profile = '';

  bannerMovie!: Movie;

  animationMovies: Movie[] = [];
  familyMovies: Movie[] = [];

  comedyMovies: Movie[] = [];
  romanceMovies: Movie[] = [];
  dramaMovies: Movie[] = [];

  actionMovies: Movie[] = [];
  horrorMovies: Movie[] = [];

  constructor(
    private movieService: MovieService,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {

    this.profile = this.profileService.getCurrentProfile();
    if (this.profile === 'Hijo') {
      this.loadKidsMovies();
    } else if (this.profile === 'Mamá') {
      this.loadMomMovies();
    } else if (this.profile === 'Papá') {
      this.loadDadMovies();
    }
  }

  private loadKidsMovies(): void {
    this.movieService.getMoviesByGenre(16).subscribe({
      next: (movies) => {
        this.animationMovies = movies;
        if (movies.length > 0) {
          this.bannerMovie = movies[0];
        }
      }
    });

    this.movieService.getMoviesByGenre(10751).subscribe({
      next: (movies) => {
        this.familyMovies = movies;
      }
    });
  }

  private loadMomMovies(): void {
    this.movieService.getMoviesByGenre(35).subscribe({
      next: (movies) => {
        this.comedyMovies = movies;
        if (!this.bannerMovie && movies.length > 0) {
          this.bannerMovie = movies[0];
        }
      }
    });

    this.movieService.getMoviesByGenre(10749).subscribe({
      next: (movies) => {
        this.romanceMovies = movies;
      }
    });

    this.movieService.getMoviesByGenre(18).subscribe({
      next: (movies) => {
        this.dramaMovies = movies;
      }
    });
  }

  private loadDadMovies(): void {
    this.movieService.getMoviesByGenre(28).subscribe({
      next: (movies) => {
        this.actionMovies = movies;
        if (movies.length > 0) {
          this.bannerMovie = movies[0];
        }
      }
    });

    this.movieService.getMoviesByGenre(27).subscribe({
      next: (movies) => {
        this.horrorMovies = movies;
      }
    });

    this.movieService.getMoviesByGenre(35).subscribe({
      next: (movies) => {
        this.comedyMovies = movies;
      }
    });

  }

}