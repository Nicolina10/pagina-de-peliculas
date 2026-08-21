import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/models/movie';
import { MovieService } from 'src/app/services/movie.service';
import { ProfileService } from 'src/app/services/profile.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.sass']
})
export class MoviesComponent implements OnInit {

  profile: string = '';

  actionMovies: Movie[] = [];
  comedyMovies: Movie[] = [];
  horrorMovies: Movie[] = [];
  romanceMovies: Movie[] = [];
  animationMovies: Movie[] = [];
  dramaMovies: Movie[] = [];
  familyMovies: Movie[] = [];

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

  // ==========================================
  // ACCIÓN
  // ==========================================

  private loadActionMovies(): void {
    this.movieService.getMoviesByGenre(28).subscribe({
      next: (movies) => {
        this.actionMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ACCION:', error);
      }
    });
  }

  // ==========================================
  // COMEDIA
  // ==========================================

  private loadComedyMovies(): void {
    this.movieService.getMoviesByGenre(35).subscribe({
      next: (movies) => {
        this.comedyMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO COMEDIA:', error);
      }
    });
  }

  // ==========================================
  // TERROR
  // ==========================================

  private loadHorrorMovies(): void {
    this.movieService.getMoviesByGenre(27).subscribe({
      next: (movies) => {
        this.horrorMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO TERROR:', error);
      }
    });
  }

  // ==========================================
  // ROMANCE
  // ==========================================

  private loadRomanceMovies(): void {
    this.movieService.getMoviesByGenre(10749).subscribe({
      next: (movies) => {
        this.romanceMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ROMANCE:', error);
      }
    });
  }

  // ==========================================
  // ANIMACIÓN
  // ==========================================

  private loadAnimationMovies(): void {
    this.movieService.getMoviesByGenre(16).subscribe({
      next: (movies) => {
        this.animationMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ANIMACIÓN:', error);
      }
    });
  }

  // ==========================================
  // FAMILIA
  // ==========================================

  private loadFamilyMovies(): void {
    this.movieService.getMoviesByGenre(10751).subscribe({
      next: (movies) => {
        this.familyMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO FAMILIA:', error);
      }
    });
  }

  // ==========================================
  // DRAMA
  // ==========================================

  private loadDramaMovies(): void {
    this.movieService.getMoviesByGenre(18).subscribe({
      next: (movies) => {
        this.dramaMovies = movies;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO DRAMA:', error);
      }
    });
  }

  // ==========================================
  // PERFIL HIJO
  // ==========================================

  private loadKidsMovies(): void {
    this.loadAnimationMovies();
    this.loadFamilyMovies();
  }

  // ==========================================
  // PERFIL MAMÁ
  // ==========================================

  private loadMomMovies(): void {
    this.loadComedyMovies();
    this.loadRomanceMovies();
    this.loadDramaMovies();
  }

  // ==========================================
  // PERFIL PAPÁ
  // ==========================================

  private loadDadMovies(): void {
    this.loadActionMovies();
    this.loadHorrorMovies();
    this.loadComedyMovies();
  }

}