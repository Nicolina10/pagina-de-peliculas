import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { BannerComponent } from './components/banner/banner.component';
import { MovieCardComponent } from './components/movie-card/movie-card.component';
import { MovieCarouselComponent } from './components/movie-carousel/movie-carousel.component';
import { FooterComponent } from './components/footer/footer.component';
import { SearchComponent } from './components/search/search.component';
import { HomeComponent } from './pages/home/home.component';
import { MovieDetailsComponent } from './pages/movie-details/movie-details.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { HttpClientModule } from '@angular/common/http';
import { MoviesComponent } from './pages/movies/movies.component';
import { SeriesComponent } from './pages/series/series.component';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MoviePreviewDirective } from './directives/movie-preview.directive';
import { LoginComponent } from './pages/login/login.component';
import { ProfilesComponent } from './pages/profiles/profiles.component';
import { LucideAngularModule, Sparkles, Users, Laugh, Heart, Drama, Zap, Ghost } from 'lucide-angular';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    BannerComponent,
    MovieCardComponent,
    MovieCarouselComponent,
    FooterComponent,
    SearchComponent,
    HomeComponent,
    MovieDetailsComponent,
    FavoritesComponent,
    MoviesComponent,
    SeriesComponent,
    MoviePreviewDirective,
    LoginComponent,
    ProfilesComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    LucideAngularModule.pick({ Sparkles, Users, Laugh, Heart, Drama, Zap, Ghost })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
