import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from 'src/app/services/movie.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.sass']
})
export class MovieDetailsComponent implements OnInit {

  movie: any;
  trailerUrl!: SafeResourceUrl;
  videoId = '';
  showTrailer = false;
  isSeries = false;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    const isSeries =
      this.isSeries =
        this.route.snapshot.routeConfig?.path === 'series/:id';

    if (isSeries) {

      this.movieService.getSeriesById(id).subscribe({
        next: (response) => {
          this.movie = response;
        }
      });

      this.movieService.getSeriesTrailer(id).subscribe({
        next: (response) => {

          const trailer = response.results.find(
            (video: any) => video.site === 'YouTube'
          );

          if (trailer) {
            this.videoId = trailer.key;
            this.trailerUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
              'https://www.youtube.com/embed/' +
              trailer.key +
              '?autoplay=1'
            );
          }

        }
      });

    } else {

      this.movieService.getMovieById(id).subscribe({
        next: (response) => {
          this.movie = response;
        }
      });

      this.movieService.getMovieTrailer(id).subscribe({
        next: (response) => {

          const trailer = response.results.find(
            (video: any) => video.site === 'YouTube'
          );

          if (trailer) {
            this.videoId = trailer.key;
            this.trailerUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
              'https://www.youtube.com/embed/' +
              trailer.key +
              '?autoplay=1'
            );
          }

        }
      });

    }

  }

  openTrailer(): void {
    this.showTrailer = true;
  }

  closeTrailer(): void {
    this.showTrailer = false;
  }

}