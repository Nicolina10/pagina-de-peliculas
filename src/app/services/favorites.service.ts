import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';
import { ProfileService } from './profile.service';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  constructor(private profileService: ProfileService) {}

  private getStorageKey(): string {
    const profile = this.profileService.getCurrentProfile();
    return `favorites_${profile}`;
  }

  getFavorites(): Movie[] {
    return JSON.parse(localStorage.getItem(this.getStorageKey()) || '[]');
  }

  addFavorite(movie: Movie): void {
    const favorites = this.getFavorites();
    const exists = favorites.find(f => f.id === movie.id);
    if (!exists) {
      favorites.push(movie);
      localStorage.setItem(this.getStorageKey(), JSON.stringify(favorites));
    }
  }

  removeFavorite(id: number): void {
    const favorites = this.getFavorites().filter(movie => movie.id !== id);
    localStorage.setItem(this.getStorageKey(), JSON.stringify(favorites));
  }

  isFavorite(id: number): boolean {
    return this.getFavorites().some(movie => movie.id === id);
  }

  toggleFavorite(movie: Movie): void {
    if (this.isFavorite(movie.id)) {
      this.removeFavorite(movie.id);
    } else {
      this.addFavorite(movie);
    }
  }

}