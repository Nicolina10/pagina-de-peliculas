import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = environment.apiUrl;
  private apiKey = environment.apiKey;

  constructor(private http: HttpClient) {}

  getPopularMovies() {
    return this.http.get<any>(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=es-ES&page=1`
    );
  }

  getMovieById(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`
    );
  }

}