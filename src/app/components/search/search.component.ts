import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from 'src/app/services/movie.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.sass']
})
export class SearchComponent {

  query = '';
  results: any[] = [];
  noResults = false;

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  searchMovies() {
    if(this.query.length < 2){
      this.results = [];
      return;
    }

    this.movieService.search(this.query).subscribe(results => {
      this.results = results;
      this.noResults = results.length === 0;
    });
  }

  goTo(movie:any){
    if(movie.mediaType === 'movie'){
      this.router.navigate(['/movie', movie.id]);
    }else{
      this.router.navigate(['/series', movie.id]);
    }
    this.results = [];
    this.query = '';
  }
}