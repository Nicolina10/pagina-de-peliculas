import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = environment.apiUrl;
  private apiKey = environment.apiKey;

  constructor(private http: HttpClient) { }

  private mapMovie(movie: any): Movie {

    return {
      id: movie.id,
      title: movie.title,
      year: Number(movie.release_date?.split('-')[0]),
      rating: movie.vote_average,
      genre: '',
      image: 'https://image.tmdb.org/t/p/w500' + movie.poster_path,
      overview: movie.overview,
      backdrop: 'https://image.tmdb.org/t/p/original' + movie.backdrop_path,
      mediaType: 'movie'
    };

  }

  getPopularMovies() {
    return this.http.get<any>(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&language=es-ES&page=1`
    ).pipe(
      map(response =>
        response.results.map((movie: any) => this.mapMovie(movie))
      )
    );
  }

  getMoviesByGenre(genreId: number) {
    return this.http.get<any>(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&language=es-ES&with_genres=${genreId}`
    ).pipe(
      map(response =>
        response.results.map((movie: any) => this.mapMovie(movie))
      )
    );
  }

  getMoviesByGenres(genreIds: string) {
    return this.http.get<any>(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&language=es-ES&with_genres=${genreIds}`
    ).pipe(
      map(response =>
        response.results.map((movie: any) => this.mapMovie(movie))
      )
    );
  }

  getMovieById(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`
    );
  }

  getPopularSeries() {
    return this.http.get<any>(
      `${this.apiUrl}/tv/popular?api_key=${this.apiKey}&language=es-ES&page=1`
    ).pipe(
      map(response =>
        response.results.map((serie: any) => ({
          id: serie.id,
          title: serie.name,
          year: Number(serie.first_air_date?.split('-')[0]),
          rating: serie.vote_average,
          genre: '',
          image: 'https://image.tmdb.org/t/p/w500' + serie.poster_path,
          overview: serie.overview,
          backdrop: 'https://image.tmdb.org/t/p/original' + serie.backdrop_path,
          mediaType: 'tv'
        }))
      )
    );

  }

  getSeriesById(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/tv/${id}?api_key=${this.apiKey}&language=es-ES`
    );
  }

  getSeriesTrailer(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/tv/${id}/videos?api_key=${this.apiKey}&language=es-ES`
    );
  }

  getSeriesByGenre(genreId: number) {
    return this.http.get<any>(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&language=es-ES&with_genres=${genreId}`
    ).pipe(
      map(response =>
        response.results.map((serie: any) => ({
          id: serie.id,
          title: serie.name,
          year: Number(serie.first_air_date?.split('-')[0]),
          rating: serie.vote_average,
          genre: '',
          image: 'https://image.tmdb.org/t/p/w500' + serie.poster_path,
          overview: serie.overview,
          backdrop: 'https://image.tmdb.org/t/p/original' + serie.backdrop_path,
          mediaType: 'tv'
        }))
      )
    );
  }

  getSeriesByGenres(genreIds: string) {
    return this.http.get<any>(
      `${this.apiUrl}/discover/tv?api_key=${this.apiKey}&language=es-ES&with_genres=${genreIds}`
    ).pipe(
      map(response =>
        response.results.map((serie: any) => ({
          id: serie.id,
          title: serie.name,
          year: Number(
            serie.first_air_date?.split('-')[0]
          ),
          rating: serie.vote_average,
          genre: '',
          image:
            'https://image.tmdb.org/t/p/w500' +
            serie.poster_path,
          overview: serie.overview,
          backdrop:
            'https://image.tmdb.org/t/p/original' +
            serie.backdrop_path,
          mediaType: 'tv'
        }))
      )
    );
  }

  getMovieTrailer(id: number) {
    console.log('Consultando trailer para:', id);
    return this.http.get<any>(
      `${this.apiUrl}/movie/${id}/videos?api_key=${this.apiKey}&language=es-ES`
    );
  }

  search(query: string) {
    return this.http.get<any>(
      `${this.apiUrl}/search/multi?api_key=${this.apiKey}&language=es-ES&query=${query}`
    ).pipe(
      map(response =>
        response.results
          .filter((item: any) =>
            (item.media_type === 'movie' ||
              item.media_type === 'tv') &&
            item.poster_path
          )
          .slice(0, 8)
          .map((item: any) => ({
            id: item.id,
            title: item.title || item.name,
            year: Number(
              (item.release_date || item.first_air_date || '')
                .split('-')[0]
            ),
            rating: item.vote_average,
            genre: '',
            mediaType: item.media_type,
            image:
              'https://image.tmdb.org/t/p/w500' +
              item.poster_path,
            overview: item.overview,
            backdrop:
              'https://image.tmdb.org/t/p/original' +
              item.backdrop_path
          }))
      )
    );
  }

  getKidsMovies() {
    return this.http.get<any>(
      `${this.apiUrl}/discover/movie?api_key=${this.apiKey}&language=es-ES&with_genres=16,10751`
    ).pipe(
      map(response =>
        response.results.map((movie: any) => this.mapMovie(movie))
      )
    );
  }

  getMoviesByProfile(isChild: boolean) {
    if (isChild) {
      return this.getKidsMovies();
    }
    return this.getPopularMovies();
  }

}