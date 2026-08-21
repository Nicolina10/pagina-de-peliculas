import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/models/movie';
import { MovieService } from 'src/app/services/movie.service';
import { ProfileService } from 'src/app/services/profile.service';

@Component({
  selector: 'app-series',
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.sass']
})
export class SeriesComponent implements OnInit {

  profile: string = '';

  actionSeries: Movie[] = [];
  comedySeries: Movie[] = [];
  horrorSeries: Movie[] = [];
  romanceSeries: Movie[] = [];
  animationSeries: Movie[] = [];
  familySeries: Movie[] = [];
  dramaSeries: Movie[] = [];

  constructor(
    private movieService: MovieService,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {

    this.profile = this.profileService.getCurrentProfile();
    console.log('Perfil actual en Series:', this.profile);
    if (this.profile === 'Hijo') {
      this.loadKidsSeries();
    } else if (this.profile === 'Mamá') {
      this.loadMomSeries();
    } else if (this.profile === 'Papá') {
      this.loadDadSeries();
    }
  }

  // ==========================================
  // PERFIL HIJO
  // ==========================================

  private loadKidsSeries(): void {

    this.loadAnimationSeries();
    this.loadFamilySeries();

  }

  // ==========================================
  // PERFIL MAMÁ
  // ==========================================

  private loadMomSeries(): void {

    this.loadComedySeries();
    this.loadDramaSeries();
    this.loadRomanceSeries();

  }

  // ==========================================
  // PERFIL PAPÁ
  // ==========================================

  private loadDadSeries(): void {

    this.loadActionSeries();
    this.loadHorrorSeries();
    this.loadComedySeries();

  }

  // ==========================================
  // ACCIÓN Y AVENTURA
  // ==========================================

  private loadActionSeries(): void {
    this.movieService.getSeriesByGenre(10759).subscribe({
      next: (series) => {
        this.actionSeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ACCIÓN:', error);
      }
    });
  }

  // ==========================================
  // COMEDIA
  // ==========================================

  private loadComedySeries(): void {
    this.movieService.getSeriesByGenre(35).subscribe({
      next: (series) => {
        this.comedySeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO COMEDIA:', error);
      }
    });
  }

  // ==========================================
  // TERROR / MISTERIO
  // ==========================================

  private loadHorrorSeries(): void {
    this.movieService.getSeriesByGenre(9648).subscribe({
      next: (series) => {
        this.horrorSeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO TERROR:', error);
      }
    });
  }

  // ==========================================
  // ANIMACIÓN
  // ==========================================

  private loadAnimationSeries(): void {
    this.movieService.getSeriesByGenre(16).subscribe({
      next: (series) => {
        this.animationSeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ANIMACIÓN:', error);
      }
    });
  }

  // ==========================================
  // FAMILIA
  // ==========================================

  private loadFamilySeries(): void {
    this.movieService.getSeriesByGenre(10751).subscribe({
      next: (series) => {
        this.familySeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO FAMILIA:', error);
      }
    });
  }

  // ==========================================
  // DRAMA
  // ==========================================

  private loadDramaSeries(): void {
    this.movieService.getSeriesByGenre(18).subscribe({
      next: (series) => {
        this.dramaSeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO DRAMA:', error);
      }
    });
  }

  private loadRomanceSeries(): void {
    this.movieService.getSeriesByGenre(10766).subscribe({
      next: (series) => {
        this.romanceSeries = series;
      },
      error: (error) => {
        console.error('❌ ERROR CARGANDO ROMANCE:', error);
      }
    });
  }

}