import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from 'src/app/services/profile.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.sass']
})
export class NavbarComponent implements OnInit {

  profile = '';
  showProfileMenu = false;

  constructor(
    private router: Router,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {
    this.profile = this.profileService.getCurrentProfile();
  }

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  changeProfile(profile: string): void {
    localStorage.setItem('profile', profile);
    this.profile = profile;
    this.showProfileMenu = false;
    // Recargamos la página para que películas y series
    // se actualicen según el nuevo perfil
    window.location.reload();
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('profile');

    this.router.navigate(['/login']);
  }
}