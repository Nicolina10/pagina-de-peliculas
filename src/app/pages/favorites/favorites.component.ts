import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/models/movie';
import { FavoritesService } from 'src/app/services/favorites.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.sass']
})
export class FavoritesComponent implements OnInit {

   favorites: Movie[] = [];

  constructor(
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.favorites = this.favoritesService.getFavorites();
  }


}
